import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';
import { GameState } from '../types';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

type Point = { x: number; y: number };

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, gameState, setGameState }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 0, y: -1 });
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateTimeRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const hitSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!hitSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setSpeed(INITIAL_SPEED);
    setGameState(prev => ({ ...prev, score: 0, isGameOver: false, isPaused: false }));
    onScoreChange(0);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
        break;
      case ' ':
        setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
        break;
    }
  }, [direction, setGameState]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = useCallback((time: number) => {
    if (gameState.isGameOver || gameState.isPaused) {
      gameLoopRef.current = requestAnimationFrame(update);
      return;
    }

    const deltaTime = time - lastUpdateTimeRef.current;

    if (deltaTime >= speed) {
      lastUpdateTimeRef.current = time;
      setDirection(nextDirection);

      setSnake(prevSnake => {
        const head = { x: prevSnake[0].x + nextDirection.x, y: prevSnake[0].y + nextDirection.y };

        // Wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameState(prev => ({ ...prev, isGameOver: true }));
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setGameState(prev => ({ ...prev, isGameOver: true }));
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Food collision
        if (head.x === food.x && head.y === food.y) {
          const newScore = gameState.score + 10;
          setGameState(prev => ({
            ...prev,
            score: newScore,
            highScore: Math.max(prev.highScore, newScore)
          }));
          onScoreChange(newScore);
          setFood(generateFood(newSnake));
          setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }

    gameLoopRef.current = requestAnimationFrame(update);
  }, [gameState.isGameOver, gameState.isPaused, gameState.score, speed, nextDirection, food, generateFood, setGameState, onScoreChange]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [update]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#ffffff' : '#00f3ff';
      ctx.shadowBlur = isHead ? 15 : 8;
      ctx.shadowColor = isHead ? '#ffffff' : '#00f3ff';

      const pad = 1;
      const x = segment.x * cellSize + pad;
      const y = segment.y * cellSize + pad;
      const size = cellSize - pad * 2;

      ctx.beginPath();
      ctx.roundRect(x, y, size, size, isHead ? 4 : 2);
      ctx.fill();
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    const foodX = food.x * cellSize + cellSize / 2;
    const foodY = food.y * cellSize + cellSize / 2;
    ctx.beginPath();
    ctx.arc(foodX, foodY, cellSize / 3, 0, Math.PI * 2);
    ctx.fill();

    // Reset shadow for next draw
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue via-neon-pink to-neon-green rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

      <div className="relative bg-black rounded-lg overflow-hidden border border-white/10 shadow-2xl">
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="max-w-full h-auto aspect-square"
        />

        <AnimatePresence>
          {(gameState.isGameOver || gameState.isPaused) && (
            <motion.div
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
              exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 z-10"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass p-10 flex flex-col items-center gap-8 max-w-sm w-full mx-4"
              >
                {gameState.isGameOver ? (
                  <>
                    <div className="text-center">
                      <h2 className="text-4xl font-black neon-pink uppercase italic tracking-tighter mb-2">Systems Critical</h2>
                      <div className="text-[10px] text-white/40 uppercase tracking-[0.3em]">Game Over / Neural Disconnect</div>
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Final Magnitude</div>
                      <div className="text-5xl font-mono font-bold neon-cyan">{gameState.score.toLocaleString().padStart(6, '0')}</div>
                    </div>

                    <button
                      onClick={resetGame}
                      className="group relative px-8 py-4 bg-neon-pink/10 hover:bg-neon-pink/20 border border-neon-pink/40 rounded-xl transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative flex items-center gap-3">
                        <RotateCcw size={20} className="neon-pink" />
                        <span className="font-bold uppercase tracking-widest text-sm neon-pink">Reinitialize</span>
                      </div>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="text-center">
                      <h2 className="text-4xl font-black neon-cyan uppercase italic tracking-tighter mb-2">Signal Halted</h2>
                      <div className="text-[10px] text-white/40 uppercase tracking-[0.3em]">Paused / Ready to Transmit</div>
                    </div>

                    <button
                      onClick={() => setGameState(prev => ({ ...prev, isPaused: false }))}
                      className="group relative px-10 py-5 bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/40 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.1)]"
                    >
                      <div className="relative flex items-center gap-3">
                        <Play size={24} className="neon-cyan" fill="currentColor" fillOpacity={0.2} />
                        <span className="font-black uppercase tracking-[0.2em] text-lg neon-cyan">Resume</span>
                      </div>
                    </button>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex justify-between items-center px-2">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-neon-blue/10 rounded-lg border border-neon-blue/20">
            <Trophy size={16} className="text-neon-blue" />
          </div>
          <div>
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">High Score</div>
            <div className="text-lg font-bold leading-none">{gameState.highScore}</div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">Current Score</div>
          <div className="text-2xl font-bold neon-text-green leading-none">{gameState.score}</div>
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
