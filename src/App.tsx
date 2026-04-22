import React, { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { GameState } from './types';
import { Gamepad2, Info, Github, ExternalLink, Music, Trophy, Star } from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    highScore: 3892, // Matching initial design mock high score
    isGameOver: false,
    isPaused: true,
  });

  const handleScoreChange = (score: number) => {
    setGameState(prev => ({ ...prev, score }));
  };

  return (
    <div className="h-screen w-screen bg-cyber-dark text-white p-6 relative overflow-hidden flex flex-col font-sans">
      <div className="mesh-gradient"></div>

      {/* Header */}
      <header className="flex items-center justify-between glass px-8 py-4 mb-6 shrink-0 h-24">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-tr from-[#00f3ff] to-[#ff00ff] rounded-lg shadow-[0_0_20px_rgba(0,243,255,0.4)]"></div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic font-digital glitch-text">
            SYNTH<span className="neon-cyan">SNAKE</span>
          </h1>
        </div>

        <div className="flex items-center space-x-12">
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Current Score</div>
            <div className="text-2xl font-mono font-bold neon-cyan">{gameState.score.toLocaleString().padStart(6, '0')}</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">High Score</div>
            <div className="text-2xl font-mono font-bold neon-pink">{gameState.highScore.toLocaleString().padStart(6, '0')}</div>
          </div>
          <div className="text-center hidden sm:block">
            <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Level</div>
            <div className="text-2xl font-mono font-bold">04</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex gap-6 overflow-hidden">
        {/* Left Sidebar: Music */}
        <aside className="w-80 flex flex-col shrink-0">
          <MusicPlayer />
        </aside>

        {/* Center: Game Area */}
        <section className="flex-1 glass relative flex items-center justify-center border-white/5 overflow-hidden">
          <div className="absolute top-4 left-4 flex space-x-2 items-center">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
            <div className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Live Feed - Game Layer 0x1</div>
          </div>
          
          <div className="transform scale-95 transition-transform duration-500 hover:scale-100">
            <SnakeGame
              onScoreChange={handleScoreChange}
              gameState={gameState}
              setGameState={setGameState}
            />
          </div>
        </section>

        {/* Right Sidebar: Stats & Info */}
        <aside className="w-72 flex flex-col space-y-4 shrink-0">
          <div className="glass p-5 flex flex-col h-1/2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">Game Stats</h2>
            <div className="space-y-5">
              <div className="flex justify-between items-center group">
                <span className="text-sm text-white/60 transition-colors group-hover:text-white">Snake Size</span>
                <span className="font-mono neon-cyan">{(gameState.score / 10 + 1).toFixed(0)}u</span>
              </div>
              <div className="flex justify-between items-center group">
                <span className="text-sm text-white/60 transition-colors group-hover:text-white">Multiplier</span>
                <span className="font-mono text-white">x2.5</span>
              </div>
              <div className="flex justify-between items-center group">
                <span className="text-sm text-white/60 transition-colors group-hover:text-white">Food Eaten</span>
                <span className="font-mono text-white">{(gameState.score / 10).toFixed(0).padStart(2, '0')}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                <div className="text-[10px] uppercase text-white/30">Current Buff</div>
                <div className="text-xs text-[#ff00ff] font-bold italic animate-pulse">HYPER-SPEED (0:08)</div>
              </div>
            </div>
          </div>

          <div className="glass p-5 flex flex-col flex-1 min-h-0">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">How to Play</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <kbd className="bg-white/10 px-2 py-1 rounded text-[10px] border border-white/20 font-mono shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">W/A/S/D</kbd>
                <span className="text-xs text-white/60">Move Player</span>
              </div>
              <div className="flex items-center space-x-3">
                <kbd className="bg-white/10 px-2 py-1 rounded text-[10px] border border-white/20 font-mono shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">SPACE</kbd>
                <span className="text-xs text-white/60">Toggle Play/Pause</span>
              </div>
              <div className="flex items-center space-x-3">
                <kbd className="bg-white/10 px-2 py-1 rounded text-[10px] border border-white/20 font-mono shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">ESC</kbd>
                <span className="text-xs text-white/60">Audio Menu</span>
              </div>
            </div>
            <div className="mt-auto pt-6 flex flex-col items-center">
              <div className="flex space-x-4 mb-4">
                <a href="#" className="opacity-30 hover:opacity-100 transition-opacity"><Github size={16} /></a>
                <a href="#" className="opacity-30 hover:opacity-100 transition-opacity"><ExternalLink size={16} /></a>
              </div>
              <div className="text-[10px] text-white/20 text-center uppercase tracking-tight font-mono">System v2.0.4 - Secure Connection</div>
            </div>
          </div>
        </aside>
      </main>

      {/* Decorative BG Text */}
      <div className="fixed -bottom-4 -left-4 select-none opacity-[0.02] font-black text-[200px] leading-none tracking-tighter">SYNTH</div>
      <div className="fixed -top-4 -right-4 select-none opacity-[0.02] font-black text-[200px] leading-none tracking-tighter">SNAKE</div>
    </div>
  );
}
