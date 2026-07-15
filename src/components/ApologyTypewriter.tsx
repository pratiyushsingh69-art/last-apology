import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface ApologyTypewriterProps {
  onComplete: () => void;
}

const APOLOGY_LINES = [
  "I've spent a lot of time thinking about everything that happened.",
  "Looking back, I realize I made mistakes.",
  "There were moments where I should have understood your situation better instead of only thinking about my own feelings.",
  "If my repeated attempts to talk to you made things uncomfortable or difficult, I'm genuinely sorry.",
  "Hurting you was never my intention.",
  "I know an apology cannot erase the past.",
  "But I still wanted to say it properly, at least once."
];

export default function ApologyTypewriter({ onComplete }: ApologyTypewriterProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>(Array(APOLOGY_LINES.length).fill(""));
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animationCompleted, setAnimationCompleted] = useState(false);

  useEffect(() => {
    if (currentLineIndex >= APOLOGY_LINES.length) {
      setAnimationCompleted(true);
      onComplete();
      return;
    }

    const currentFullLine = APOLOGY_LINES[currentLineIndex];

    if (isPaused) {
      // Pause briefly after each sentence is fully typed
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setCurrentLineIndex((prev) => prev + 1);
        setCharIndex(0);
      }, 1200); // 1.2s pause between sentences for premium contemplative pace
      return () => clearTimeout(pauseTimer);
    }

    if (charIndex < currentFullLine.length) {
      const typingTimer = setTimeout(() => {
        setVisibleLines((prev) => {
          const updated = [...prev];
          updated[currentLineIndex] = currentFullLine.substring(0, charIndex + 1);
          return updated;
        });
        setCharIndex((prev) => prev + 1);
      }, 35); // Gentle, natural typing speed
      return () => clearTimeout(typingTimer);
    } else {
      // Finished typing current line, enter pause state
      setIsPaused(true);
    }
  }, [currentLineIndex, charIndex, isPaused, onComplete]);

  return (
    <div className="space-y-6 max-w-lg text-center leading-relaxed font-sans text-[#333333] mb-4">
      {APOLOGY_LINES.map((fullLine, index) => {
        const displayedText = visibleLines[index];
        const isCurrent = index === currentLineIndex && !animationCompleted;
        const isPast = index < currentLineIndex || animationCompleted;

        // Respect original typographic highlighting
        let textClass = "text-slate-600 text-sm md:text-base font-normal";
        if (index === 3) {
          // "If my repeated attempts..."
          textClass = "text-purple-950 font-medium text-sm md:text-base";
        } else if (index === 6) {
          // "But I still wanted to say it properly, at least once."
          textClass = "text-slate-800 font-semibold text-sm md:text-base";
        }

        if (!displayedText && !isCurrent) {
          return null;
        }

        return (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`${textClass} relative min-h-[1.5em]`}
          >
            {displayedText}
            {isCurrent && (
              <span
                className="inline-block ml-1 w-[2px] h-[1.1em] bg-purple-500 align-middle animate-[pulse_0.8s_infinite]"
                style={{ animationDuration: '0.8s' }}
              />
            )}
          </motion.p>
        );
      })}
    </div>
  );
}
