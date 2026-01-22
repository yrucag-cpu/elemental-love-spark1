import { useEffect, useState, useRef } from 'react';
import { useAudio } from '@/hooks/useAudio';

interface FireworksCelebrationProps {
  isActive: boolean;
  onComplete?: () => void;
}

interface Firework {
  id: number;
  x: number;
  targetY: number;
  color: string;
}

const FireworksCelebration = ({ isActive, onComplete }: FireworksCelebrationProps) => {
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const { playSound } = useAudio();
  const hasPlayedRef = useRef(false);

  // Simple elegant color palette
  const colors = [
    '#FFD700', // Gold
    '#FF6B9D', // Rose Pink
    '#00CED1', // Turquoise
    '#9370DB', // Purple
    '#FF69B4', // Hot Pink
  ];

  useEffect(() => {
    if (!isActive) {
      hasPlayedRef.current = false;
      return;
    }
    
    if (hasPlayedRef.current) return;
    hasPlayedRef.current = true;

    // Launch 5 simple fireworks with staggered timing
    const launchTimes = [0, 600, 1200, 1800, 2400];
    
    launchTimes.forEach((delay, i) => {
      setTimeout(() => {
        // Play firework sound
        playSound('firework', 0.25);
        
        const newFirework: Firework = {
          id: Date.now() + i,
          x: 15 + i * 17, // Spread evenly across screen
          targetY: 20 + Math.random() * 15,
          color: colors[i % colors.length],
        };
        
        setFireworks(prev => [...prev, newFirework]);
        
        // Remove after animation completes
        setTimeout(() => {
          setFireworks(prev => prev.filter(f => f.id !== newFirework.id));
        }, 2000);
      }, delay);
    });

    if (onComplete) {
      setTimeout(onComplete, 4000);
    }
    
    return () => {
      setFireworks([]);
    };
  }, [isActive, onComplete, playSound]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes firework-rise {
          0% {
            transform: translateY(100vh) scale(0.5);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          60% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(0) scale(0);
            opacity: 0;
          }
        }
        
        @keyframes spark-burst {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          30% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        
        @keyframes spark-ray {
          0% {
            transform: scaleY(0);
            opacity: 0;
          }
          30% {
            transform: scaleY(1);
            opacity: 1;
          }
          100% {
            transform: scaleY(1.5) translateY(-20px);
            opacity: 0;
          }
        }
      `}</style>

      {fireworks.map((firework) => (
        <div
          key={firework.id}
          className="absolute"
          style={{
            left: `${firework.x}%`,
            top: `${firework.targetY}%`,
          }}
        >
          {/* Main burst circle */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${firework.color}80 0%, ${firework.color}40 40%, transparent 70%)`,
              animation: 'spark-burst 1.5s ease-out forwards',
              animationDelay: '0.5s',
            }}
          />
          
          {/* Simple rays */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 origin-bottom"
              style={{
                width: 3,
                height: 40,
                background: `linear-gradient(to top, transparent, ${firework.color})`,
                transform: `rotate(${i * 45}deg)`,
                animation: 'spark-ray 1.2s ease-out forwards',
                animationDelay: `${0.5 + i * 0.03}s`,
              }}
            />
          ))}
          
          {/* Rising trail */}
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              width: 4,
              height: 60,
              background: `linear-gradient(to top, transparent, ${firework.color})`,
              animation: 'firework-rise 1s ease-out forwards',
              transformOrigin: 'bottom',
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default FireworksCelebration;
