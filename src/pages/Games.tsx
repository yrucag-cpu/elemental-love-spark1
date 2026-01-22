import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Grid3X3, Droplets, ArrowLeft } from 'lucide-react';
import CinematicParticles from '@/components/CinematicParticles';
import ElementMatch from '@/components/ElementMatch';
import SudokuGame from '@/components/SudokuGame';
import { useAudio } from '@/hooks/useAudio';

type GameType = 'menu' | 'match' | 'sudoku';
type TransitionType = 'none' | 'water' | 'fire' | 'fusion' | 'elemental-storm' | 'hearth-warmth';

const Games = () => {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [activeGame, setActiveGame] = useState<GameType>('menu');
  const [gamesCompleted, setGamesCompleted] = useState({ match: false, sudoku: false });
  const [transition, setTransition] = useState<TransitionType>('none');

  const handleBack = () => {
    playSound('click');
    navigate('/');
  };

  const handleGameSelect = (game: 'match' | 'sudoku') => {
    playSound('click');
    const transitionType = game === 'match' ? 'water' : 'fire';
    setTransition(transitionType);
    
    setTimeout(() => {
      setActiveGame(game);
      setTransition('none');
    }, 1200);
  };

  const handleGameComplete = (game: 'match' | 'sudoku') => {
    setGamesCompleted(prev => ({ ...prev, [game]: true }));
    // Show outro transition before returning to menu
    setTransition('fusion');
    setTimeout(() => {
      setActiveGame('menu');
      setTransition('none');
    }, 1400);
  };

  const handleContinue = () => {
    playSound('click');
    setTransition('hearth-warmth');
    setTimeout(() => {
      navigate('/bakery');
    }, 1600);
  };

  const allGamesComplete = gamesCompleted.match || gamesCompleted.sudoku;

  // Water transition overlay
  const WaterTransition = () => (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes water-wave-in {
          0% { transform: translateX(-100%) scaleX(1.5); }
          50% { transform: translateX(0%) scaleX(1); }
          100% { transform: translateX(100%) scaleX(1.5); }
        }
        @keyframes water-ripple-expand {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(4); opacity: 0; }
        }
        @keyframes water-droplet {
          0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0.5; }
        }
      `}</style>
      
      <div 
        className="absolute inset-0 bg-gradient-to-r from-water-deep via-water-primary to-water-glow"
        style={{ animation: 'water-wave-in 1.2s ease-in-out forwards' }}
      />
      
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-40 h-40 rounded-full border-4 border-water-glow/50"
            style={{ 
              animation: 'water-ripple-expand 1.2s ease-out forwards',
              animationDelay: `${i * 0.15}s`
            }}
          />
        ))}
      </div>
      
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-4 h-6 rounded-full bg-water-glow/60"
          style={{
            left: `${Math.random() * 100}%`,
            animation: 'water-droplet 1s ease-in forwards',
            animationDelay: `${Math.random() * 0.5}s`
          }}
        />
      ))}
    </div>
  );

  // Enhanced Fire transition with smoother effects
  const FireTransition = () => (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes fire-burst-smooth {
          0% { transform: scale(0); opacity: 0; }
          30% { opacity: 1; }
          50% { transform: scale(1.5); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes fire-spark-smooth {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-100vh) scale(0); opacity: 0; }
        }
        @keyframes fire-ring-smooth {
          0% { transform: scale(0) rotate(0deg); opacity: 1; }
          100% { transform: scale(3) rotate(180deg); opacity: 0; }
        }
        @keyframes fire-tongue {
          0% { transform: scaleY(0); opacity: 0; }
          30% { transform: scaleY(1.2); opacity: 1; }
          60% { transform: scaleY(0.8); opacity: 0.8; }
          100% { transform: scaleY(0); opacity: 0; }
        }
      `}</style>
      
      {/* Central fire burst */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-96 h-96 rounded-full bg-gradient-radial from-fire-glow via-fire-primary to-fire-deep"
          style={{ animation: 'fire-burst-smooth 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards' }}
        />
      </div>
      
      {/* Fire rings */}
      {[...Array(5)].map((_, i) => (
        <div key={i} className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-60 h-60 rounded-full border-8 border-fire-primary/60"
            style={{ 
              animation: 'fire-ring-smooth 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
              animationDelay: `${i * 0.08}s`
            }}
          />
        </div>
      ))}
      
      {/* Flame tongues from edges */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`tongue-${i}`}
          className="absolute bottom-0 w-16 h-40 bg-gradient-to-t from-fire-deep via-fire-primary to-fire-glow rounded-t-full origin-bottom"
          style={{
            left: `${10 + i * 11}%`,
            animation: 'fire-tongue 1s cubic-bezier(0.4, 0, 0.2, 1) forwards',
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
      
      {/* Fire sparks */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute bottom-0 w-3 h-3 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            background: `hsl(${20 + Math.random() * 30} 100% ${60 + Math.random() * 30}%)`,
            animation: 'fire-spark-smooth 1s cubic-bezier(0.4, 0, 0.2, 1) forwards',
            animationDelay: `${Math.random() * 0.3}s`
          }}
        />
      ))}
    </div>
  );

  // Fire-Water Fusion transition
  const FusionTransition = () => (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden bg-background/30">
      <style>{`
        @keyframes fusion-fire-spiral {
          0% { transform: rotate(0deg) translateX(150px) scale(0); opacity: 0; }
          20% { opacity: 1; scale: 1; }
          80% { opacity: 1; }
          100% { transform: rotate(720deg) translateX(0) scale(1.5); opacity: 0; }
        }
        @keyframes fusion-water-spiral {
          0% { transform: rotate(180deg) translateX(150px) scale(0); opacity: 0; }
          20% { opacity: 1; scale: 1; }
          80% { opacity: 1; }
          100% { transform: rotate(900deg) translateX(0) scale(1.5); opacity: 0; }
        }
        @keyframes fusion-center-explode {
          0% { transform: scale(0); opacity: 0; }
          30% { opacity: 1; }
          50% { transform: scale(1); opacity: 1; }
          100% { transform: scale(80); opacity: 0; }
        }
        @keyframes fusion-shimmer {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        @keyframes fusion-particle {
          0% { transform: scale(0) rotate(0); opacity: 1; }
          100% { transform: scale(2) rotate(360deg) translateY(-100px); opacity: 0; }
        }
      `}</style>
      
      {/* Central fusion container */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Fire spiral particles */}
        {[...Array(16)].map((_, i) => (
          <div
            key={`fire-${i}`}
            className="absolute w-10 h-10 rounded-full"
            style={{
              background: `radial-gradient(circle, hsl(var(--fire-glow)), hsl(var(--fire-primary)))`,
              animation: 'fusion-fire-spiral 2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
              animationDelay: `${i * 0.08}s`,
              boxShadow: '0 0 30px hsl(var(--fire-primary))'
            }}
          />
        ))}
        
        {/* Water spiral particles */}
        {[...Array(16)].map((_, i) => (
          <div
            key={`water-${i}`}
            className="absolute w-10 h-10 rounded-full"
            style={{
              background: `radial-gradient(circle, hsl(var(--water-glow)), hsl(var(--water-primary)))`,
              animation: 'fusion-water-spiral 2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
              animationDelay: `${i * 0.08}s`,
              boxShadow: '0 0 30px hsl(var(--water-primary))'
            }}
          />
        ))}
        
        {/* Center fusion explosion */}
        <div
          className="absolute w-40 h-40 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, hsl(var(--fire-primary)), hsl(var(--accent)), hsl(var(--water-primary)), hsl(var(--accent)), hsl(var(--fire-primary)))',
            animation: 'fusion-center-explode 2s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards',
          }}
        />
        
        {/* Shimmer overlay */}
        <div 
          className="absolute w-60 h-60 rounded-full bg-gradient-to-r from-fire-glow/50 via-white/30 to-water-glow/50"
          style={{ animation: 'fusion-shimmer 0.5s ease-in-out infinite' }}
        />
      </div>
      
      {/* Scattered fusion particles */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 rounded-full"
          style={{
            top: '50%',
            left: '50%',
            background: i % 2 === 0 ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))',
            animation: 'fusion-particle 1.5s ease-out forwards',
            animationDelay: `${0.5 + Math.random() * 0.5}s`,
            transform: `rotate(${i * 12}deg)`,
          }}
        />
      ))}
    </div>
  );

  // Hearth Warmth transition - gentle fire/water blend for Fire Place
  const HearthWarmthTransition = () => (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes hearth-glow {
          0% { opacity: 0; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.2); }
        }
        @keyframes ember-rise {
          0% { transform: translateY(100vh) scale(0.5); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 0.8; }
          100% { transform: translateY(-20vh) scale(0); opacity: 0; }
        }
        @keyframes warmth-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
      `}</style>
      
      {/* Warm radial gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(var(--fire-glow)/0.8) 0%, hsl(var(--fire-primary)/0.6) 30%, hsl(var(--fire-deep)/0.4) 60%, transparent 100%)',
          animation: 'hearth-glow 1.6s ease-in-out forwards',
        }}
      />
      
      {/* Gentle warmth pulses */}
      {[...Array(3)].map((_, i) => (
        <div
          key={`pulse-${i}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-64 h-64 rounded-full"
            style={{
              background: `radial-gradient(circle, hsl(var(--fire-glow)/0.5), transparent)`,
              animation: 'warmth-pulse 0.8s ease-in-out infinite',
              animationDelay: `${i * 0.2}s`,
            }}
          />
        </div>
      ))}
      
      {/* Floating embers */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`ember-${i}`}
          className="absolute rounded-full"
          style={{
            width: 6 + Math.random() * 8,
            height: 6 + Math.random() * 8,
            left: `${5 + Math.random() * 90}%`,
            background: `radial-gradient(circle, hsl(var(--fire-glow)), hsl(var(--fire-primary)))`,
            boxShadow: '0 0 10px hsl(var(--fire-glow))',
            animation: 'ember-rise 1.4s ease-out forwards',
            animationDelay: `${Math.random() * 0.6}s`,
          }}
        />
      ))}
      
      {/* Center glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-32 h-32 rounded-full bg-fire-glow/50 blur-3xl"
          style={{ animation: 'hearth-glow 1.6s ease-in-out forwards' }}
        />
      </div>
    </div>
  );

  // Keep elemental storm for alternate use
  const ElementalStormTransition = () => (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes storm-vortex {
          0% { transform: rotate(0deg) scale(0); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: rotate(720deg) scale(3); opacity: 0; }
        }
      `}</style>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-64 h-64 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, hsl(var(--fire-primary)), hsl(var(--fire-glow)), hsl(var(--accent)), hsl(var(--water-glow)), hsl(var(--water-primary)), hsl(var(--accent)), hsl(var(--fire-primary)))',
            animation: 'storm-vortex 1.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
          }}
        />
      </div>
    </div>
  );

  if (activeGame === 'match') {
    return (
      <div className="min-h-screen bg-dark-gradient text-foreground overflow-hidden">
        <CinematicParticles />
        <ElementMatch 
          onBack={() => setActiveGame('menu')} 
          onComplete={() => handleGameComplete('match')}
        />
      </div>
    );
  }

  if (activeGame === 'sudoku') {
    return (
      <div className="min-h-screen bg-dark-gradient text-foreground overflow-hidden">
        <CinematicParticles />
        {transition === 'fusion' && <FusionTransition />}
        <SudokuGame 
          onBack={() => setActiveGame('menu')} 
          onComplete={() => handleGameComplete('sudoku')}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-gradient text-foreground overflow-hidden">
      <CinematicParticles />
      
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="fixed top-4 left-4 z-50 p-3 rounded-full glass-dark hover:bg-white/10 transition-all duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 text-foreground/80 group-hover:text-foreground transition-colors" />
      </button>
      
      {/* Transition overlays */}
      {transition === 'water' && <WaterTransition />}
      {transition === 'fire' && <FireTransition />}
      {transition === 'fusion' && <FusionTransition />}
      {transition === 'elemental-storm' && <ElementalStormTransition />}
      {transition === 'hearth-warmth' && <HearthWarmthTransition />}
      
      <section className="relative min-h-screen py-12 sm:py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-fire-deep/10 via-background to-water-deep/10" />
        
        <div className="absolute top-1/4 left-10 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-radial from-fire-primary/20 to-transparent blur-2xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-10 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-radial from-water-primary/20 to-transparent blur-2xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <Gamepad2 className="w-8 h-8 sm:w-10 sm:h-10 text-accent animate-pulse-glow" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-script text-gradient-combined mb-4">
              Harmony Games
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Complete a game to unlock the next chapter...
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {/* Element Match Game Card */}
            <button
              onClick={() => handleGameSelect('match')}
              className="group relative p-6 sm:p-8 rounded-3xl glass-dark hover:glass-water transition-all duration-500 text-left overflow-hidden"
            >
              {gamesCompleted.match && (
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-water-primary/30 text-water-glow text-sm">
                  ✓ Complete
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-to-br from-water-primary/0 to-water-deep/0 group-hover:from-water-primary/10 group-hover:to-water-deep/20 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-water-primary/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Droplets className="w-7 h-7 sm:w-8 sm:h-8 text-water-glow" />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-script text-water-glow mb-2 sm:mb-3">
                  Element Match
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base mb-4">
                  Match the elemental pairs! Find all the fire and water matches.
                </p>
                
                <div className="flex items-center gap-2 text-sm text-water-primary">
                  <span>Play now</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </button>
            
            {/* Element Sudoku Game Card */}
            <button
              onClick={() => handleGameSelect('sudoku')}
              className="group relative p-6 sm:p-8 rounded-3xl glass-dark hover:glass-fire transition-all duration-500 text-left overflow-hidden"
            >
              {gamesCompleted.sudoku && (
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-fire-primary/30 text-fire-glow text-sm">
                  ✓ Complete
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-to-br from-fire-primary/0 to-fire-deep/0 group-hover:from-fire-primary/10 group-hover:to-fire-deep/20 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-fire-primary/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Grid3X3 className="w-7 h-7 sm:w-8 sm:h-8 text-fire-glow" />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-script text-fire-glow mb-2 sm:mb-3">
                  Element Sudoku
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base mb-4">
                  Solve the elemental puzzle with fire and water!
                </p>
                
                <div className="flex items-center gap-2 text-sm text-fire-primary">
                  <span>Play now</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </button>
          </div>
          
          {/* Continue button with fusion effect */}
          {allGamesComplete && (
            <div className="text-center mt-12 animate-fade-in-up">
              <button
                onClick={handleContinue}
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-fire-primary via-accent to-water-primary text-white font-medium text-lg overflow-hidden transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10">Continue to Fire Place →</span>
                <div className="absolute inset-0 bg-gradient-to-r from-water-primary via-accent to-fire-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Games;
