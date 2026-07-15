import { useState, useEffect, useRef } from 'react';

interface TypingAnimationProps {
  text: string;
  speed?: number; // ms per character
  delay?: number; // initial delay before starting
  className?: string;
}

export default function TypingAnimation({
  text,
  speed = 120,
  delay = 500,
  className = ""
}: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const indexRef = useRef(0);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    // Reset state when mounting or text changing
    setDisplayedText("");
    setIsDone(false);
    indexRef.current = 0;

    const startTyping = () => {
      timerRef.current = setInterval(() => {
        if (indexRef.current < text.length) {
          setDisplayedText((prev) => prev + text.charAt(indexRef.current));
          indexRef.current += 1;
        } else {
          setIsDone(true);
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
        }
      }, speed);
    };

    const initialTimeout = setTimeout(startTyping, delay);

    return () => {
      clearTimeout(initialTimeout);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [text, speed, delay]);

  return (
    <span className={`inline-flex items-center ${className}`} id="typewriter-container">
      <span>{displayedText}</span>
      <span
        id="typewriter-cursor"
        className={`inline-block ml-1 w-[2px] h-[0.95em] bg-purple-400 rounded-full ${
          isDone ? 'animate-[pulse_1.5s_infinite]' : 'animate-[opacity_0.6s_infinite]'
        }`}
        style={{
          opacity: isDone ? 0.4 : 1,
          animation: isDone ? 'pulse 1.5s infinite' : 'none',
        }}
      />
    </span>
  );
}
