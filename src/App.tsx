import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-mono selection:bg-magenta selection:text-white overflow-x-hidden relative">
      {/* Global Effects */}
      <div className="bg-noise" />
      <div className="scanlines" />
      
      {/* CRT Vignette */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]" />

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center gap-12">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.1, repeat: 3, repeatType: "reverse" }}
          className="text-center relative"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase glitch-text" data-text="SYSTEM_FAILURE">
            SYSTEM_FAILURE
          </h1>
          <div className="mt-2 flex justify-center gap-4 text-xs md:text-sm font-tech tracking-widest text-cyan-400">
            <span className="bg-cyan-900/30 px-2 py-1 border border-cyan-500/50">ERR_CODE: 0x5F3</span>
            <span className="bg-magenta-900/30 px-2 py-1 border border-magenta-500/50 animate-pulse">REBOOTING...</span>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Game */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 50, damping: 10 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 text-cyan-500 font-tech text-xs">
              &lt;MODULE_SNAKE_EXE&gt;
            </div>
            <div className="border-2 border-cyan-500 bg-black/80 p-1 shadow-[4px_4px_0px_0px_rgba(0,255,255,0.5)]">
              <SnakeGame />
            </div>
            <div className="absolute -bottom-4 -right-4 text-cyan-500 font-tech text-xs text-right">
              &lt;/END_PROCESS&gt;
            </div>
          </motion.div>

          {/* Right Column: Music & Logs */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 50, damping: 10, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            {/* Music Player Module */}
            <div className="relative">
               <div className="absolute -top-4 -left-4 text-magenta-500 font-tech text-xs">
                &lt;AUDIO_STREAM_DECODER&gt;
              </div>
              <div className="border-2 border-magenta-500 bg-black/80 p-1 shadow-[4px_4px_0px_0px_rgba(255,0,255,0.5)]">
                <MusicPlayer />
              </div>
            </div>

            {/* System Logs / Controls */}
            <div className="border border-white/20 bg-black/50 p-4 font-tech text-xs text-gray-400 h-48 overflow-y-auto crt-flicker">
              <div className="mb-2 text-yellow-400 border-b border-yellow-400/30 pb-1">
                &gt; SYSTEM_LOGS
              </div>
              <div className="space-y-1">
                <p>&gt; Initializing kernel...</p>
                <p>&gt; Loading audio drivers... <span className="text-green-500">OK</span></p>
                <p>&gt; Mounting snake_engine.dll... <span className="text-green-500">OK</span></p>
                <p className="text-red-500">&gt; WARNING: Memory leak detected at 0x004F</p>
                <p>&gt; User input detected.</p>
                <p>&gt; Rendering frame buffer...</p>
                <p className="animate-pulse">&gt; Awaiting command...</p>
              </div>
              
              <div className="mt-4 border-t border-white/10 pt-2">
                 <div className="text-white mb-1">CONTROLS_MAPPING:</div>
                 <div className="grid grid-cols-2 gap-2">
                    <span>[ARROW_KEYS]</span> <span className="text-cyan-400">NAVIGATE</span>
                    <span>[SPACE]</span> <span className="text-magenta-400">EXECUTE/HALT</span>
                 </div>
              </div>
            </div>

          </motion.div>
        </div>
      </main>
    </div>
  );
}
