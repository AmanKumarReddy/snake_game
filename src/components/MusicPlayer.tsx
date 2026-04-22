import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2, Brain, Disc, Headphones } from 'lucide-react';
import { TRACKS } from '../constants';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="glass p-5 flex-1 flex flex-col relative overflow-hidden">
      <div className="mesh-gradient opacity-30"></div>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center justify-between mb-6 shrink-0">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Neural Library</h2>
        <div className="p-1.5 bg-white/5 rounded-md border border-white/10 group cursor-pointer hover:border-neon-cyan/50 transition-colors">
          <Headphones size={12} className="text-white/40 group-hover:text-neon-cyan transition-colors" />
        </div>
      </div>

      <div className="space-y-3 overflow-y-auto pr-1 flex-1 custom-scrollbar">
        {TRACKS.map((track, idx) => (
          <div 
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(idx);
              setIsPlaying(idx === currentTrackIndex ? !isPlaying : true);
            }}
            className={`flex items-center p-3 rounded-xl transition-all cursor-pointer group hover:bg-white/5 border ${idx === currentTrackIndex ? 'bg-white/10 border-white/20' : 'border-transparent'}`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 shrink-0 transition-colors ${idx === currentTrackIndex ? 'bg-neon-cyan/20' : 'bg-white/5 group-hover:bg-white/10'}`}>
              {idx === currentTrackIndex && isPlaying ? (
                <div className="flex gap-0.5 items-end h-4">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: ["20%", "100%", "40%", "80%"] }}
                      transition={{ duration: 0.5 + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
                      className="w-1 bg-neon-cyan rounded-full"
                    />
                  ))}
                </div>
              ) : (
                <Disc size={16} className={`${idx === currentTrackIndex ? 'neon-cyan' : 'text-white/40'}`} />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className={`text-sm font-bold truncate ${idx === currentTrackIndex ? 'neon-cyan' : 'text-white/70'}`}>{track.title}</div>
              <div className="text-[10px] text-white/30 uppercase tracking-widest">{track.artist} • {track.genre}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-8 border-t border-white/5">
        <div className="flex justify-between items-end mb-3">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono text-white/30 uppercase tracking-tighter">Current Signal</span>
            <div className="text-[10px] font-mono neon-cyan">{currentTrack.title.toUpperCase()}: {audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'} / {formatTime(currentTrack.duration)}</div>
          </div>
          <div className="text-[10px] font-mono text-white/20 italic tracking-widest">HQ BUFFERED</div>
        </div>

        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden relative mb-8">
          <motion.div 
            className="h-full bg-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.6)]" 
            style={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.1 }}
          />
        </div>

        <div className="flex justify-between items-center px-4">
          <button 
            onClick={prevTrack}
            className="opacity-40 hover:opacity-100 hover:text-neon-cyan transition-all transform active:scale-90"
          >
            <SkipBack size={24} fill="currentColor" fillOpacity={0.1} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full border border-neon-cyan flex items-center justify-center bg-neon-cyan/5 hover:bg-neon-cyan/10 neon-cyan group active:scale-95 transition-all shadow-[0_0_25px_rgba(0,243,255,0.1)]"
          >
            {isPlaying ? (
              <Pause size={28} fill="currentColor" fillOpacity={0.2} />
            ) : (
              <Play size={28} className="translate-x-0.5" fill="currentColor" fillOpacity={0.2} />
            )}
          </button>

          <button 
            onClick={nextTrack}
            className="opacity-40 hover:opacity-100 hover:text-neon-cyan transition-all transform active:scale-90"
          >
            <SkipForward size={24} fill="currentColor" fillOpacity={0.1} />
          </button>
        </div>
      </div>
    </div>
  );
};

const formatTime = (seconds: number) => {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec.toString().padStart(2, '0')}`;
};

export default MusicPlayer;
