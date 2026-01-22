import { useEffect, useState } from 'react';

interface ConfettiCelebrationProps {
  isActive: boolean;
  onComplete?: () => void;
}

interface Particle {
  id: number;
  x: number;
  startX: number;
  color: string;
  delay: number;
  size: number;
  rotation: number;
  type: 'confetti' | 'paper' | 'star' | 'heart' | 'sparkle';
  drift: number;
}

const ConfettiCelebration = ({ isActive, onComplete }: ConfettiCelebrationProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (isActive) {
      // Generate fountain-style particles that shoot up from bottom center
      const newParticles: Particle[] = Array.from({ length: 120 }, (_, i) => ({
        id: i,
        x: 45 + Math.random() * 10, // Start from center bottom area
        startX: 45 + Math.random() * 10,
        color: [
          'hsl(var(--fire-primary))',
          'hsl(var(--fire-glow))',
          'hsl(var(--water-primary))',
          'hsl(var(--water-glow))',
          'hsl(var(--accent))',
          '#FFD700',
          '#FF69B4',
          '#00CED1',
        ][Math.floor(Math.random() * 8)],
        delay: Math.random() * 0.8,
        size: 8 + Math.random() * 16,
        rotation: Math.random() * 360,
        type: ['confetti', 'paper', 'star', 'heart', 'sparkle'][Math.floor(Math.random() * 5)] as Particle['type'],
        drift: (Math.random() - 0.5) * 80, // Horizontal drift for spread
      }));
      setParticles(newParticles);

      if (onComplete) {
        setTimeout(onComplete, 4000);
      }
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes fountain-up {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(-20vh) translateX(var(--drift)) rotate(180deg) scale(1);
          }
          40% {
            opacity: 1;
            transform: translateY(-70vh) translateX(calc(var(--drift) * 1.5)) rotate(360deg) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(20vh) translateX(calc(var(--drift) * 2)) rotate(720deg) scale(0.5);
          }
        }
        
        @keyframes sparkle-burst {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 1;
          }
          100% {
            transform: scale(0) rotate(360deg) translateY(-50vh);
            opacity: 0;
          }
        }
        
        @keyframes star-twinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
      `}</style>

      {/* Fountain particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            bottom: '0%',
            width: particle.size,
            height: particle.type === 'paper' ? particle.size * 1.5 : particle.size,
            backgroundColor: particle.type !== 'heart' ? particle.color : 'transparent',
            borderRadius: particle.type === 'star' || particle.type === 'sparkle' ? '0' : particle.type === 'confetti' ? '2px' : '4px',
            clipPath: particle.type === 'star' 
              ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
              : particle.type === 'sparkle'
              ? 'polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%)'
              : 'none',
            animation: `fountain-up ${3 + Math.random() * 1.5}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
            animationDelay: `${particle.delay}s`,
            ['--drift' as any]: `${particle.drift}px`,
          }}
        >
          {particle.type === 'heart' && (
            <span style={{ fontSize: particle.size, color: particle.color }}>❤️</span>
          )}
        </div>
      ))}

      {/* Additional burst sparkles from center */}
      {[...Array(24)].map((_, i) => (
        <div
          key={`sparkle-${i}`}
          className="absolute"
          style={{
            left: '50%',
            bottom: '10%',
            width: 12,
            height: 12,
            background: i % 2 === 0 ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))',
            clipPath: 'polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%)',
            animation: 'sparkle-burst 2s ease-out forwards',
            animationDelay: `${0.1 + i * 0.05}s`,
            transform: `rotate(${i * 15}deg)`,
          }}
        />
      ))}

      {/* Glowing orbs rising */}
      {[...Array(10)].map((_, i) => (
        <div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${20 + i * 7}%`,
            bottom: '-5%',
            width: 20 + Math.random() * 15,
            height: 20 + Math.random() * 15,
            background: `radial-gradient(circle, ${i % 2 === 0 ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))'}, transparent)`,
            animation: `fountain-up ${4 + Math.random()}s ease-out forwards`,
            animationDelay: `${i * 0.15}s`,
            ['--drift' as any]: `${(i - 5) * 30}px`,
            filter: 'blur(2px)',
          }}
        />
      ))}
    </div>
  );
};

export default ConfettiCelebration;
