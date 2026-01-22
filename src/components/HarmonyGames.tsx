import { useState } from 'react';
import { Gamepad2, Grid3X3, Droplets } from 'lucide-react';
import ElementMatch from './ElementMatch';
import SudokuGame from './SudokuGame';

type GameType = 'menu' | 'match' | 'sudoku';

const HarmonyGames = () => {
  const [activeGame, setActiveGame] = useState<GameType>('menu');

  if (activeGame === 'match') {
    return <ElementMatch onBack={() => setActiveGame('menu')} />;
  }

  if (activeGame === 'sudoku') {
    return <SudokuGame onBack={() => setActiveGame('menu')} onComplete={() => setActiveGame('menu')} />;
  }

  return (
    <section className="relative min-h-screen py-20 flex items-center justify-center overflow-hidden">
      {/* Mixed element background */}
      <div className="absolute inset-0 bg-gradient-to-br from-fire-deep/10 via-background to-water-deep/10" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-gradient-radial from-fire-primary/20 to-transparent blur-2xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-radial from-water-primary/20 to-transparent blur-2xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <Gamepad2 className="w-10 h-10 text-accent animate-pulse-glow" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-script text-gradient-combined mb-4">
            Harmony Games
          </h2>
          <p className="text-muted-foreground text-lg">
            A little fun before the big reveal...
          </p>
        </div>
        
        {/* Game selection */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Element Match Game Card */}
          <button
            onClick={() => setActiveGame('match')}
            className="group relative p-8 rounded-3xl glass-dark hover:glass-water transition-all duration-500 text-left overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-water-primary/0 to-water-deep/0 group-hover:from-water-primary/10 group-hover:to-water-deep/20 transition-all duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-water-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Droplets className="w-8 h-8 text-water-glow" />
              </div>
              
              <h3 className="text-2xl font-script text-water-glow mb-3">
                Element Match
              </h3>
              <p className="text-muted-foreground mb-4">
                Match the elemental pairs! Find all the fire and water matches to reveal a special message.
              </p>
              
              <div className="flex items-center gap-2 text-sm text-water-primary">
                <span>Play now</span>
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </button>
          
          {/* Element Sudoku Game Card */}
          <button
            onClick={() => setActiveGame('sudoku')}
            className="group relative p-8 rounded-3xl glass-dark hover:glass-fire transition-all duration-500 text-left overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-fire-primary/0 to-fire-deep/0 group-hover:from-fire-primary/10 group-hover:to-fire-deep/20 transition-all duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-fire-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Grid3X3 className="w-8 h-8 text-fire-glow" />
              </div>
              
              <h3 className="text-2xl font-script text-fire-glow mb-3">
                Element Sudoku
              </h3>
              <p className="text-muted-foreground mb-4">
                Solve the elemental puzzle with fire and water!
              </p>
              
              <div className="flex items-center gap-2 text-sm text-fire-primary">
                <span>Play now</span>
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HarmonyGames;
