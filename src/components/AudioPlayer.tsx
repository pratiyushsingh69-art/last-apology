import { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { ambientPiano } from '../utils/audioSynth';

interface AudioPlayerProps {
  shouldStartOnInteraction?: boolean;
}

export default function AudioPlayer({ shouldStartOnInteraction = false }: AudioPlayerProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Sync state with ambientPiano status on load
    const active = ambientPiano.active();
    if (active) {
      setHasStarted(true);
      setIsMuted(false);
    }
  }, []);

  const handleToggle = () => {
    if (!hasStarted) {
      // Start the synthesizer for the very first time
      ambientPiano.start();
      ambientPiano.toggleMute(false);
      setHasStarted(true);
      setIsMuted(false);
    } else {
      const nextMuteState = !isMuted;
      setIsMuted(nextMuteState);
      ambientPiano.toggleMute(nextMuteState);
    }
  };

  // Automatically start audio if requested from parents on first click
  useEffect(() => {
    if (shouldStartOnInteraction && !hasStarted) {
      ambientPiano.start();
      ambientPiano.toggleMute(false);
      setHasStarted(true);
      setIsMuted(false);
    }
  }, [shouldStartOnInteraction]);

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col items-end">
      <button
        id="audio-toggle-button"
        onClick={handleToggle}
        className="flex items-center gap-2.5 px-4 py-2 rounded-full glass-card hover:bg-white/60 active:scale-95 transition-all duration-300 shadow-sm border border-white/40 cursor-pointer text-gray-700 hover:text-purple-700 group"
        aria-label={isMuted ? "Unmute peaceful music" : "Mute peaceful music"}
      >
        <div className="relative w-4 h-4 flex items-center justify-center">
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-gray-500 group-hover:text-purple-500 transition-colors" />
          ) : (
            <Volume2 className="w-4 h-4 text-purple-600 transition-colors animate-pulse" />
          )}
        </div>

        <span className="text-xs font-mono tracking-wide text-gray-600 group-hover:text-purple-700 transition-colors select-none">
          {isMuted ? "Calm Music Off" : "Calm Music On"}
        </span>

        {/* Dynamic Soundwaves Visualizer (jumping audio bar effect) */}
        {!isMuted && (
          <div className="flex items-end gap-[2px] h-3 w-3 pb-[1px]" id="audio-bars">
            <span className="w-[2px] bg-purple-500/80 rounded-full animate-[bounce_1s_infinite_100ms] h-full" style={{ animationDuration: '0.9s' }}></span>
            <span className="w-[2px] bg-purple-500/80 rounded-full animate-[bounce_1s_infinite_300ms] h-[60%]" style={{ animationDuration: '1.2s' }}></span>
            <span className="w-[2px] bg-purple-500/80 rounded-full animate-[bounce_1s_infinite_0ms] h-[80%]" style={{ animationDuration: '0.8s' }}></span>
          </div>
        )}
      </button>

      {/* Very polite initial callout tooltip */}
      {!hasStarted && (
        <div className="mt-2 mr-1 px-3 py-1.5 rounded-lg bg-white/75 backdrop-blur-sm border border-purple-100 shadow-xs max-w-[200px] text-right pointer-events-none animate-fade-in animate-[bounce_4s_infinite]">
          <p className="text-[10px] font-mono text-purple-600/90 leading-normal">
            Click here for gentle piano background score
          </p>
        </div>
      )}
    </div>
  );
}
