import React, { useState, useEffect, useRef } from 'react';
import { Pause, Play, RotateCcw, RotateCw, Volume2 } from 'lucide-react';

interface AudioPlayerCardProps {
  image?: string;
  title?: string;
  episodeString?: string;
  episodePageUrl?: string;
}

const transcriptData = [
  { time: 0, text: "Welcome to Resonator. Today we have a special gues.." },
  { time: 4, text: "Can you tell us more about your journey into full-stack " },
  { time: 10, text: "It all started when I wanted to build minimal, highly" },
  { time: 16, text: "Fascinating. Let's look closely at how geometry inf.." },
  { time: 22, text: "Designing systems requires clean whitespace, accura.." }
];

export const AudioPlayerCard: React.FC<AudioPlayerCardProps> = ({
  image = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
  title = "Timmy Mike: the nature of design",
  episodeString = "Episode 1 • Typography",
  episodePageUrl = "#"
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const totalDuration = 28; 

  const typingIntervalRef = useRef<number | null>(null);

  // 1. Playback Timer Loop
  useEffect(() => {
    let interval: number | null = null;
    
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentTime((prevTime) => {
          if (prevTime >= totalDuration) {
            return 0; 
          }
          return prevTime + 1;
        });
      }, 1000);
    } else if (interval) {
      window.clearInterval(interval);
    }
    
    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, [isPlaying]);

  // 2. Compute current phrase instantly
  const currentPhrase = [...transcriptData]
    .reverse()
    .find((item) => currentTime >= item.time)?.text || "";

  // 3. Smooth Character Typewriter Effect
  useEffect(() => {
    if (typingIntervalRef.current) {
      window.clearInterval(typingIntervalRef.current);
    }

    let currentIndex = 0;

    typingIntervalRef.current = window.setInterval(() => {
      setDisplayedText(currentPhrase.slice(0, currentIndex));
      currentIndex++;

      if (currentIndex > currentPhrase.length && typingIntervalRef.current) {
        window.clearInterval(typingIntervalRef.current);
      }
    }, 55); 

    return () => {
      if (typingIntervalRef.current) window.clearInterval(typingIntervalRef.current);
    };
  }, [currentPhrase]);

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercent = (currentTime / totalDuration) * 100;

  // Waveform heights
  const waveHeights = [25, 45, 20, 65, 40, 80, 50, 95, 55, 75, 35, 60, 30, 45, 20];

  return (
    /* Added transition-all duration-500 ease-in-out below so the card expands and contracts smoothly */
    <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-neutral-100 flex flex-col md:flex-row gap-6 items-center transition-all duration-500 ease-in-out h-auto w-full">
      
      {/* Inline Styles for Slower, Smoother Animation Render */}
      <style>{`
        @keyframes inline-vibrate-wave {
          0% { transform: scaleY(0.4) translateY(0px); }
          50% { transform: scaleY(1.1) translateY(-0.5px); }
          100% { transform: scaleY(0.5) translateY(0.5px); }
        }
        .animate-live-wave {
          animation: inline-vibrate-wave 0.45s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }
      `}</style>

      {/* Thumbnail Frame */}
      <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden shrink-0 shadow-sm relative self-start md:self-center">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover grayscale-5"
        />
      </div>
      
      {/* Content Column - Swapped min-h-24 to h-auto min-h-fit for flexible fluid adjustment */}
      <div className="flex-1 w-full flex flex-col justify-between h-auto min-h-fit transition-all duration-500">
        
        {/* Top Details Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 mb-2">
          <div className="space-y-0.5">
            <span className="text-[10px] tracking-wider uppercase font-bold text-neutral-400">
              {episodeString}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight leading-snug">
              {title}
            </h3>
          </div>
          
          <a 
            href={episodePageUrl} 
            className="text-xs font-semibold text-neutral-800 hover:text-black shrink-0 flex items-center gap-1 group sm:mt-1"
          >
            Episode page <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </a>
        </div>

       {/* Typewriter Lyrics Block - Dynamic auto-height adjustment setup */}
                <div className="my-2 h-auto min-h-6 flex items-center select-none transition-all duration-300">
                <p className="text-xs font-medium text-neutral-600 tracking-wide border-l-2 border-neutral-900 pl-2.5 break-words whitespace-pre-wrap w-full">
                    {displayedText}
                    <span className="inline-block w-1 h-3.5 bg-neutral-900 ml-1 animate-pulse align-middle"></span>
                </p>
                </div>

        {/* Action Controls & Wave Track Container */}
        <div className="flex flex-col xl:flex-row items-center gap-4 mt-3 w-full">
          
          {/* Action Triggers Grid Block (Play, Back, Forward) */}
          <div className="flex items-center justify-between sm:justify-start gap-4 w-full xl:w-auto shrink-0 border-b xl:border-0 border-neutral-100/70 pb-3 xl:pb-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full bg-neutral-900 hover:bg-black text-white flex items-center justify-center transition-all shadow-xs shrink-0 transform active:scale-95 cursor-pointer"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" className="ml-0.5" />}
              </button>
              
              <button 
                onClick={() => setCurrentTime((prev) => Math.max(0, prev - 5))}
                className="text-neutral-400 hover:text-neutral-700 transition-colors shrink-0 cursor-pointer" 
                aria-label="Rewind 5 seconds"
              >
                <RotateCcw size={16} />
              </button>
              
              <button 
                onClick={() => setCurrentTime((prev) => Math.min(totalDuration, prev + 5))}
                className="text-neutral-400 hover:text-neutral-700 transition-colors shrink-0 cursor-pointer" 
                aria-label="Forward 5 seconds"
              >
                <RotateCw size={16} />
              </button>
            </div>

            {/* Mobile Timestamp display */}
            <span className="text-xs font-mono text-neutral-400 tracking-tighter select-none xl:hidden">
              {formatTime(currentTime)} / {formatTime(totalDuration)}
            </span>
          </div>

          {/* Timeline Progress and Horizontal Audio String Track Wrapper */}
          <div className="flex-1 flex items-center gap-3 sm:gap-4 w-full h-8">
            
            {/* Real-time Vibrating Horizontal Wave */}
            <div className="flex items-center justify-center gap-0.5 w-20 sm:w-24 md:w-32 shrink-0 h-8 relative overflow-hidden bg-neutral-50 rounded-lg border border-neutral-100/70 px-1.5">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-neutral-200 z-0"></div>
              
              <div className="w-full h-full flex items-center justify-between relative z-10">
                {waveHeights.map((maxHeight, index) => (
                  <div
                    key={index}
                    className={`w-0.5 bg-neutral-950 rounded-full will-change-transform ${isPlaying ? 'animate-live-wave' : ''}`}
                    style={{
                      height: `${maxHeight}%`,
                      transformOrigin: 'center',
                      animationDelay: `${(index * 0.03).toFixed(2)}s`,
                      transform: !isPlaying ? 'scaleY(0.2)' : undefined
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Custom Track Progress Slider */}
            <div className="flex-1 relative h-1 bg-neutral-200 rounded-full cursor-pointer">
              <div 
                className="absolute top-0 left-0 h-full bg-neutral-800 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-neutral-900 rounded-full shadow-md scale-0 group-hover:scale-100 transition-all"
                style={{ left: `${progressPercent}%` }}
              />
            </div>

            {/* Desktop Timestamp view Layout */}
            <span className="text-xs font-mono text-neutral-400 tracking-tighter shrink-0 select-none hidden xl:inline">
              {formatTime(currentTime)} / {formatTime(totalDuration)}
            </span>
            
            <button 
              aria-label="Volume setting" 
              className="text-neutral-400 hover:text-neutral-700 transition-colors shrink-0 cursor-pointer"
            >
              <Volume2 size={16} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};