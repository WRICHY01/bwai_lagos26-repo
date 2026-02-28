import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { tracks } from '../data/tracks';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [visualizerData, setVisualizerData] = useState<number[]>(new Array(20).fill(10));
  const audioRef = useRef<HTMLAudioElement>(null);
  const animationRef = useRef<number>(0);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Autoplay prevented", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const updateVisualizer = () => {
      if (isPlaying) {
        setVisualizerData(prev => prev.map(() => Math.random() * 90 + 10));
        animationRef.current = requestAnimationFrame(updateVisualizer);
      }
    };

    if (isPlaying) {
      updateVisualizer();
    } else {
      cancelAnimationFrame(animationRef.current);
      setVisualizerData(new Array(20).fill(10));
    }

    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full bg-black p-4 font-mono relative overflow-hidden group">
      {/* Glitch Overlay on Hover */}
      <div className="absolute inset-0 bg-magenta-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mix-blend-screen" />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={nextTrack}
      />
      
      <div className="flex gap-4 mb-4">
        {/* Album Art with Glitch Border */}
        <div className="relative shrink-0">
          <div className="w-20 h-20 bg-gray-800 relative overflow-hidden border border-white">
            <img 
              src={currentTrack.cover} 
              alt="Cover" 
              className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
          </div>
          {/* Decorative corners */}
          <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-cyan-500" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-magenta-500" />
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="text-xs text-cyan-500 mb-1 tracking-widest">&gt; NOW_PLAYING</div>
          <h3 className="text-white font-bold truncate text-xl uppercase glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-magenta-500 text-sm truncate font-tech">
            ARTIST_ID: {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Visualizer - Raw Data Look */}
      <div className="flex items-end justify-between space-x-[2px] h-12 mb-4 bg-gray-900/50 p-1 border-x border-white/10">
        {visualizerData.map((height, i) => (
          <div 
            key={i}
            className="w-full bg-cyan-500"
            style={{ 
              height: `${height}%`,
              opacity: isPlaying ? 0.8 : 0.2,
              backgroundColor: i % 2 === 0 ? '#00ffff' : '#ff00ff'
            }}
          />
        ))}
      </div>

      {/* Controls - Brutalist Buttons */}
      <div className="flex items-center justify-between border-t border-white/20 pt-4">
        <button 
          onClick={toggleMute}
          className="text-gray-500 hover:text-white transition-colors hover:bg-white/10 p-1"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <div className="flex items-center gap-2">
          <button 
            onClick={prevTrack}
            className="bg-gray-900 border border-gray-700 text-cyan-500 hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all p-2 active:translate-y-1"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="bg-white text-black border-2 border-white hover:bg-magenta-500 hover:border-magenta-500 hover:text-white transition-all p-3 active:translate-y-1 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="bg-gray-900 border border-gray-700 text-cyan-500 hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all p-2 active:translate-y-1"
          >
            <SkipForward size={20} />
          </button>
        </div>
        
        <div className="text-xs font-tech text-gray-500">
          VOL: {isMuted ? '00' : '85'}%
        </div>
      </div>
    </div>
  );
}
