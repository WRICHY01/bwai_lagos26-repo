import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 200;

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  // Remember the latest callback.
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the interval.
  useEffect(() => {
    function tick() {
      savedCallback.current();
    }
    if (delay !== null) {
      let id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Game State
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highScore, setHighScore] = useState(0);

  // Refs for logic that needs to be synchronous/immediate in the loop
  const directionRef = useRef<Direction>('RIGHT'); // The direction we are currently moving
  const nextDirectionRef = useRef<Direction>('RIGHT'); // The buffered next direction

  // Initialize canvas size
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = GRID_SIZE * CELL_SIZE;
      canvas.height = GRID_SIZE * CELL_SIZE;
    }
  }, []);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    let isOnSnake;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    } while (isOnSnake);
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]));
    setDirection('RIGHT');
    directionRef.current = 'RIGHT';
    nextDirectionRef.current = 'RIGHT';
    setGameOver(false);
    setScore(0);
    setIsPlaying(true);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const currentDir = directionRef.current;
    
    switch (e.key) {
      case 'ArrowUp':
        if (currentDir !== 'DOWN') nextDirectionRef.current = 'UP';
        break;
      case 'ArrowDown':
        if (currentDir !== 'UP') nextDirectionRef.current = 'DOWN';
        break;
      case 'ArrowLeft':
        if (currentDir !== 'RIGHT') nextDirectionRef.current = 'LEFT';
        break;
      case 'ArrowRight':
        if (currentDir !== 'LEFT') nextDirectionRef.current = 'RIGHT';
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const moveSnake = useCallback(() => {
    if (gameOver || !isPlaying) return;

    const nextDir = nextDirectionRef.current;
    directionRef.current = nextDir;
    setDirection(nextDir);

    const head = { ...snake[0] };

    switch (nextDir) {
      case 'UP': head.y -= 1; break;
      case 'DOWN': head.y += 1; break;
      case 'LEFT': head.x -= 1; break;
      case 'RIGHT': head.x += 1; break;
    }

    // Check collisions
    if (
      head.x < 0 || head.x >= GRID_SIZE ||
      head.y < 0 || head.y >= GRID_SIZE ||
      snake.some(segment => segment.x === head.x && segment.y === head.y)
    ) {
      setGameOver(true);
      setIsPlaying(false);
      if (score > highScore) setHighScore(score);
      return;
    }

    const newSnake = [head, ...snake];

    // Check food
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 1);
      setFood(generateFood(newSnake));
      // Don't pop the tail, so it grows
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, food, gameOver, isPlaying, score, highScore, generateFood]);

  // Use the custom interval hook
  useInterval(moveSnake, isPlaying && !gameOver ? Math.max(80, INITIAL_SPEED - score * 2) : null);

  // Drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Clear canvas - Pure Black
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Harsh Green Lines)
    ctx.strokeStyle = '#003300';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(canvas.width, i * CELL_SIZE);
      ctx.stroke();
    }

    // Draw Food (Glitchy Square)
    ctx.fillStyle = '#ff00ff'; // Magenta
    // Draw a "glitch" offset
    ctx.fillStyle = 'rgba(255, 0, 255, 0.5)';
    ctx.fillRect(
      food.x * CELL_SIZE + 2,
      food.y * CELL_SIZE + 2,
      CELL_SIZE - 4,
      CELL_SIZE - 4
    );
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(
      food.x * CELL_SIZE + 4,
      food.y * CELL_SIZE + 4,
      CELL_SIZE - 8,
      CELL_SIZE - 8
    );

    // Draw Snake (Raw Pixels)
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      
      // Glitch shadow
      ctx.fillStyle = isHead ? 'rgba(0, 255, 255, 0.5)' : 'rgba(0, 200, 0, 0.5)';
      ctx.fillRect(
        segment.x * CELL_SIZE + 3,
        segment.y * CELL_SIZE + 3,
        CELL_SIZE - 2,
        CELL_SIZE - 2
      );

      // Main body
      ctx.fillStyle = isHead ? '#00ffff' : '#00ff00'; // Cyan Head, Green Body
      ctx.fillRect(
        segment.x * CELL_SIZE + 1,
        segment.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2
      );

      // "Dead" pixel eyes for head
      if (isHead) {
        ctx.fillStyle = '#000';
        const eyeSize = 4;
        
        // Simple block eyes
        let leftEyeX = segment.x * CELL_SIZE + 4;
        let leftEyeY = segment.y * CELL_SIZE + 4;
        let rightEyeX = segment.x * CELL_SIZE + 12;
        let rightEyeY = segment.y * CELL_SIZE + 4;

        // Rotate eyes based on direction (simple logic)
        if (direction === 'DOWN') {
           leftEyeY += 8; rightEyeY += 8;
        } else if (direction === 'LEFT') {
           leftEyeX = segment.x * CELL_SIZE + 4; rightEyeX = segment.x * CELL_SIZE + 4;
           leftEyeY = segment.y * CELL_SIZE + 4; rightEyeY = segment.y * CELL_SIZE + 12;
        } else if (direction === 'RIGHT') {
           leftEyeX = segment.x * CELL_SIZE + 12; rightEyeX = segment.x * CELL_SIZE + 12;
           leftEyeY = segment.y * CELL_SIZE + 4; rightEyeY = segment.y * CELL_SIZE + 12;
        }

        ctx.fillRect(leftEyeX, leftEyeY, eyeSize, eyeSize);
        ctx.fillRect(rightEyeX, rightEyeY, eyeSize, eyeSize);
      }
    });

  }, [snake, food, direction]);

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="mb-2 flex justify-between w-full max-w-[400px] font-mono text-xs tracking-widest">
        <div className="text-cyan-500">
          SCORE: {score.toString().padStart(4, '0')}
        </div>
        <div className="text-magenta-500">
          HIGH: {highScore.toString().padStart(4, '0')}
        </div>
      </div>

      <div className="relative group">
        {/* Glitch border effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-yellow-500 to-magenta-500 opacity-50 group-hover:opacity-100 transition-opacity duration-75 animate-pulse"></div>
        
        <div className="relative bg-black p-1">
          <canvas
            ref={canvasRef}
            className="cursor-pointer image-pixelated"
            style={{ imageRendering: 'pixelated' }}
            onClick={() => !isPlaying && !gameOver && setIsPlaying(true)}
          />
          
          {/* CRT Scanline overlay for canvas */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat z-10" />

          {(!isPlaying && !gameOver) && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-20">
              <button 
                onClick={() => setIsPlaying(true)}
                className="flex items-center space-x-2 bg-cyan-500 text-black font-bold py-2 px-6 hover:bg-white hover:text-cyan-500 transition-colors font-mono uppercase tracking-widest border-2 border-transparent hover:border-cyan-500"
              >
                <Play size={20} />
                <span>INIT_GAME</span>
              </button>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/90 z-20">
              <h2 className="text-4xl font-bold text-white mb-4 font-mono glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
              <button 
                onClick={resetGame}
                className="flex items-center space-x-2 bg-black text-red-500 border border-red-500 font-bold py-2 px-6 hover:bg-red-500 hover:text-black transition-colors font-mono uppercase"
              >
                <RotateCcw size={20} />
                <span>SYSTEM_RESET</span>
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-2 text-gray-600 text-[10px] font-tech uppercase tracking-widest">
        INPUT_DEVICE: KEYBOARD_ARROWS
      </div>
    </div>
  );
}
