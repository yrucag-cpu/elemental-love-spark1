import { useState, useEffect, useMemo, useCallback } from 'react';
import { ArrowLeft, Check, RotateCcw, Clock } from 'lucide-react';

interface SudokuGameProps {
  onBack: () => void;
  onComplete: () => void;
}

// 4x4 Sudoku for simpler gameplay
const GRID_SIZE = 4;

const SudokuGame = ({ onBack, onComplete }: SudokuGameProps) => {
  const [board, setBoard] = useState<(number | null)[][]>([]);
  const [solution, setSolution] = useState<number[][]>([]);
  const [initialCells, setInitialCells] = useState<boolean[][]>([]);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [errors, setErrors] = useState<Set<string>>(new Set());
  const [timer, setTimer] = useState(0);
  const [showTransition, setShowTransition] = useState(false);

  // Generate a valid Sudoku puzzle
  const generatePuzzle = useCallback(() => {
    // Simple 4x4 solution pattern
    const baseSolution = [
      [1, 2, 3, 4],
      [3, 4, 1, 2],
      [2, 1, 4, 3],
      [4, 3, 2, 1],
    ];
    
    // Shuffle rows within blocks and columns
    const shuffled = [...baseSolution.map(row => [...row])];
    
    // Random swaps to vary the puzzle
    for (let i = 0; i < 5; i++) {
      const r1 = Math.floor(Math.random() * 2);
      const r2 = Math.floor(Math.random() * 2) + 2;
      if (Math.random() > 0.5) {
        [shuffled[r1], shuffled[r1 === 0 ? 1 : 0]] = [shuffled[r1 === 0 ? 1 : 0], shuffled[r1]];
      }
      if (Math.random() > 0.5) {
        [shuffled[r2], shuffled[r2 === 2 ? 3 : 2]] = [shuffled[r2 === 2 ? 3 : 2], shuffled[r2]];
      }
    }
    
    setSolution(shuffled);
    
    // Create puzzle by removing some cells (keep about 8-10 cells visible)
    const puzzle: (number | null)[][] = shuffled.map(row => [...row]);
    const initial: boolean[][] = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(true));
    
    let cellsToRemove = 6 + Math.floor(Math.random() * 3);
    while (cellsToRemove > 0) {
      const r = Math.floor(Math.random() * GRID_SIZE);
      const c = Math.floor(Math.random() * GRID_SIZE);
      if (puzzle[r][c] !== null) {
        puzzle[r][c] = null;
        initial[r][c] = false;
        cellsToRemove--;
      }
    }
    
    setBoard(puzzle);
    setInitialCells(initial);
    setErrors(new Set());
    setIsComplete(false);
    setTimer(0);
  }, []);

  useEffect(() => {
    generatePuzzle();
  }, [generatePuzzle]);

  // Timer
  useEffect(() => {
    if (isComplete) return;
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isComplete]);

  const handleCellClick = (row: number, col: number) => {
    if (initialCells[row]?.[col]) return;
    setSelectedCell([row, col]);
  };

  const handleNumberSelect = (num: number) => {
    if (!selectedCell) return;
    const [row, col] = selectedCell;
    if (initialCells[row][col]) return;
    
    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = newBoard[row][col] === num ? null : num;
    setBoard(newBoard);
    
    // Check for errors
    const newErrors = new Set<string>();
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newBoard[r][c] !== null && newBoard[r][c] !== solution[r][c]) {
          newErrors.add(`${r}-${c}`);
        }
      }
    }
    setErrors(newErrors);
    
    // Check completion
    const complete = newBoard.every((row, ri) => 
      row.every((cell, ci) => cell === solution[ri][ci])
    );
    if (complete) {
      setIsComplete(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleContinue = () => {
    setShowTransition(true);
    setTimeout(() => {
      onComplete();
    }, 1200);
  };

  // Element colors for numbers
  const getNumberStyle = (num: number | null) => {
    if (!num) return '';
    return num <= 2 
      ? 'text-fire-glow' // Fire elements
      : 'text-water-glow'; // Water elements
  };

  const getCellBg = (row: number, col: number) => {
    // 2x2 block coloring
    const blockRow = Math.floor(row / 2);
    const blockCol = Math.floor(col / 2);
    return (blockRow + blockCol) % 2 === 0 
      ? 'bg-fire-primary/10' 
      : 'bg-water-primary/10';
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8">
      {/* Transition overlay */}
      {showTransition && (
        <div className="fixed inset-0 z-[100] pointer-events-none">
          <style>{`
            @keyframes sudoku-complete {
              0% { transform: scale(0); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: scale(20); opacity: 0; }
            }
          `}</style>
          <div 
            className="absolute inset-0 flex items-center justify-center"
          >
            <div 
              className="w-32 h-32 rounded-full bg-gradient-to-r from-fire-primary via-accent to-water-primary"
              style={{ animation: 'sudoku-complete 1.2s ease-out forwards' }}
            />
          </div>
        </div>
      )}

      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-4 left-4 z-10 flex items-center gap-2 px-4 py-2 rounded-full glass-dark hover:bg-white/10 transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </button>

      {/* Timer */}
      <div className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 rounded-full glass-dark">
        <Clock className="w-4 h-4 text-accent" />
        <span className="text-sm font-mono">{formatTime(timer)}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl font-script text-gradient-combined mb-6">
        Element Sudoku
      </h2>

      <p className="text-muted-foreground mb-6 text-center text-sm">
        Fill each row, column, and 2×2 box with numbers 1-4
      </p>

      {/* Sudoku Grid */}
      <div className="grid grid-cols-4 gap-1 p-2 rounded-xl glass-dark mb-6">
        {board.map((row, ri) =>
          row.map((cell, ci) => (
            <button
              key={`${ri}-${ci}`}
              onClick={() => handleCellClick(ri, ci)}
              disabled={initialCells[ri]?.[ci]}
              className={`
                w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center text-2xl font-bold
                transition-all duration-200
                ${getCellBg(ri, ci)}
                ${selectedCell?.[0] === ri && selectedCell?.[1] === ci ? 'ring-2 ring-accent scale-105' : ''}
                ${initialCells[ri]?.[ci] ? 'cursor-default opacity-90' : 'cursor-pointer hover:scale-105'}
                ${errors.has(`${ri}-${ci}`) ? 'bg-red-500/30 ring-2 ring-red-500' : ''}
                ${getNumberStyle(cell)}
              `}
            >
              {cell && (
                <span className={initialCells[ri]?.[ci] ? 'opacity-70' : ''}>
                  {cell <= 2 ? '🔥' : '💧'}
                  <span className="text-sm ml-0.5">{cell}</span>
                </span>
              )}
            </button>
          ))
        )}
      </div>

      {/* Number selector */}
      {!isComplete && (
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4].map(num => (
            <button
              key={num}
              onClick={() => handleNumberSelect(num)}
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold
                transition-all duration-200 hover:scale-110
                ${num <= 2 ? 'glass-fire text-fire-glow' : 'glass-water text-water-glow'}
              `}
            >
              {num <= 2 ? '🔥' : '💧'}{num}
            </button>
          ))}
        </div>
      )}

      {/* Reset button */}
      {!isComplete && (
        <button
          onClick={generatePuzzle}
          className="flex items-center gap-2 px-4 py-2 rounded-full glass-dark hover:bg-white/10 transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-sm">New Puzzle</span>
        </button>
      )}

      {/* Completion screen */}
      {isComplete && (
        <div className="text-center animate-fade-in-up space-y-4">
          <div className="flex items-center justify-center gap-2 text-2xl text-green-400">
            <Check className="w-8 h-8" />
            <span className="font-script">Puzzle Complete!</span>
          </div>
          <p className="text-muted-foreground">
            Time: {formatTime(timer)}
          </p>
          <button
            onClick={handleContinue}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-fire-primary via-accent to-water-primary text-white font-medium hover:scale-105 transition-transform"
          >
            Continue Journey →
          </button>
        </div>
      )}
    </div>
  );
};

export default SudokuGame;
