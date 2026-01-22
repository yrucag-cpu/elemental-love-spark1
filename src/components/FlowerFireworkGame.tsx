import { useState, useEffect, useCallback } from 'react';
import { useAudio } from '@/hooks/useAudio';

interface FlowerFireworkGameProps {
  isActive: boolean;
  onComplete?: () => void;
}

interface Rocket {
  id: number;
  x: number;
  y: number;
  targetY: number;
  exploded: boolean;
}

interface FlowerParticle {
  id: number;
  x: number;
  y: number;
  emoji: string;
  angle: number;
  distance: number;
}

const FLOWER_EMOJIS = ['🌸', '🌺', '🌹', '🌷', '🌻', '💐', '🌼', '🏵️', '💮', '🪷'];

const FlowerFireworkGame = ({ isActive, onComplete }: FlowerFireworkGameProps) => {
  const [rockets, setRockets] = useState<Rocket[]>([]);
  const [particles, setParticles] = useState<FlowerParticle[]>([]);
  const [timeLeft, setTimeLeft] = useState(5);
  const [score, setScore] = useState(0);
  const { playSound } = useAudio();

  // Launch rockets periodically
  useEffect(() => {
    if (!isActive) return;

    // Reset state
    setRockets([]);
    setParticles([]);
    setTimeLeft(5);
    setScore(0);

    // Countdown timer
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Launch rockets
    const launchRocket = () => {
      const newRocket: Rocket = {
        id: Date.now() + Math.random(),
        x: 10 + Math.random() * 80,
        y: 110, // Start below screen
        targetY: 20 + Math.random() * 40,
        exploded: false,
      };
      playSound('firework', 0.2);
      setRockets(prev => [...prev, newRocket]);

      // Remove rocket after 3 seconds if not exploded
      setTimeout(() => {
        setRockets(prev => prev.filter(r => r.id !== newRocket.id));
      }, 3000);
    };

    // Launch rockets at intervals
    launchRocket();
    const launchInterval = setInterval(() => {
      if (Math.random() > 0.3) launchRocket();
    }, 600);

    // Complete after 5 seconds
    const completeTimer = setTimeout(() => {
      clearInterval(launchInterval);
      setTimeout(() => {
        onComplete?.();
      }, 1000);
    }, 5000);

    return () => {
      clearInterval(timerInterval);
      clearInterval(launchInterval);
      clearTimeout(completeTimer);
    };
  }, [isActive, onComplete, playSound]);

  // Handle rocket tap/click
  const handleRocketClick = useCallback((rocketId: number, x: number, y: number) => {
    setRockets(prev => prev.map(r => 
      r.id === rocketId ? { ...r, exploded: true } : r
    ));
    
    // Play explosion sound
    playSound('celebration', 0.3);
    
    // Create flower particles
    const newParticles: FlowerParticle[] = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      x,
      y,
      emoji: FLOWER_EMOJIS[Math.floor(Math.random() * FLOWER_EMOJIS.length)],
      angle: (i / 12) * 360,
      distance: 60 + Math.random() * 80,
    }));
    
    setParticles(prev => [...prev, ...newParticles]);
    setScore(prev => prev + 1);
    
    // Remove particles after animation
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1500);
    
    // Remove rocket
    setTimeout(() => {
      setRockets(prev => prev.filter(r => r.id !== rocketId));
    }, 100);
  }, [playSound]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden bg-background/80 backdrop-blur-sm">
      <style>{`
        @keyframes rocket-launch {
          0% { 
            transform: translateY(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% { 
            transform: translateY(-120vh);
            opacity: 1;
          }
        }
        @keyframes flower-burst {
          0% { 
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          50% {
            opacity: 1;
          }
          100% { 
            transform: translate(
              calc(-50% + var(--tx)),
              calc(-50% + var(--ty))
            ) scale(1.2);
            opacity: 0;
          }
        }
        @keyframes rocket-trail {
          0% { opacity: 1; height: 30px; }
          100% { opacity: 0; height: 60px; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px hsl(var(--fire-glow)), 0 0 40px hsl(var(--accent)/0.5); }
          50% { box-shadow: 0 0 30px hsl(var(--fire-glow)), 0 0 60px hsl(var(--accent)/0.8); }
        }
      `}</style>

      {/* Header with timer and score */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-6 z-10">
        <div className="px-4 py-2 rounded-full glass-dark text-lg font-bold">
          ⏱️ {timeLeft}s
        </div>
        <div className="px-4 py-2 rounded-full glass-fire text-lg font-bold text-fire-glow">
          🌸 {score}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center z-10">
        <p className="text-lg font-script text-gradient-combined animate-pulse">
          Tap the rockets to burst flowers! 🚀🌸
        </p>
      </div>

      {/* Rockets */}
      {rockets.map((rocket) => !rocket.exploded && (
        <div
          key={rocket.id}
          className="absolute cursor-pointer select-none"
          style={{
            left: `${rocket.x}%`,
            bottom: 0,
            animation: 'rocket-launch 2.5s ease-out forwards',
            zIndex: 20,
          }}
          onClick={() => handleRocketClick(rocket.id, rocket.x, rocket.targetY)}
          onTouchStart={(e) => {
            e.preventDefault();
            handleRocketClick(rocket.id, rocket.x, rocket.targetY);
          }}
        >
          {/* Rocket body */}
          <div 
            className="text-4xl sm:text-5xl transform -translate-x-1/2 transition-transform hover:scale-125"
            style={{ animation: 'pulse-glow 0.5s ease-in-out infinite' }}
          >
            🚀
          </div>
          {/* Trail */}
          <div 
            className="absolute top-full left-1/2 -translate-x-1/2 w-2 bg-gradient-to-b from-fire-glow via-fire-primary to-transparent rounded-full"
            style={{ animation: 'rocket-trail 0.3s ease-out infinite' }}
          />
        </div>
      ))}

      {/* Flower particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute text-3xl sm:text-4xl pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            '--tx': `${Math.cos(particle.angle * Math.PI / 180) * particle.distance}px`,
            '--ty': `${Math.sin(particle.angle * Math.PI / 180) * particle.distance}px`,
            animation: 'flower-burst 1.2s ease-out forwards',
          } as React.CSSProperties}
        >
          {particle.emoji}
        </div>
      ))}

      {/* Game complete overlay */}
      {timeLeft === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/50 animate-fade-in">
          <div className="text-center">
            <p className="text-4xl sm:text-5xl font-script text-gradient-combined mb-4">
              🎉 Amazing! 🎉
            </p>
            <p className="text-xl text-foreground/80">
              You burst {score} flower rockets!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlowerFireworkGame;
