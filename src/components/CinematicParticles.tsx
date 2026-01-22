import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  type: 'fire' | 'water' | 'spark';
}

const CinematicParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Reduced particle count for better performance
    const fireParticles: Particle[] = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      x: Math.random() * 40,
      size: 4 + Math.random() * 6,
      duration: 8 + Math.random() * 6,
      delay: Math.random() * 8,
      type: 'fire'
    }));

    const waterParticles: Particle[] = Array.from({ length: 10 }, (_, i) => ({
      id: i + 20,
      x: 60 + Math.random() * 40,
      size: 3 + Math.random() * 5,
      duration: 10 + Math.random() * 6,
      delay: Math.random() * 8,
      type: 'water'
    }));

    const sparkParticles: Particle[] = Array.from({ length: 8 }, (_, i) => ({
      id: i + 40,
      x: Math.random() * 100,
      size: 2 + Math.random() * 2,
      duration: 5 + Math.random() * 4,
      delay: Math.random() * 10,
      type: 'spark'
    }));

    setParticles([...fireParticles, ...waterParticles, ...sparkParticles]);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full ${
            particle.type === 'fire' 
              ? 'animate-float-up' 
              : particle.type === 'water'
              ? 'animate-float-down'
              : 'animate-sparkle'
          }`}
          style={{
            left: `${particle.x}%`,
            bottom: particle.type === 'fire' ? '-5%' : particle.type === 'water' ? 'auto' : '50%',
            top: particle.type === 'water' ? '-5%' : particle.type === 'spark' ? `${30 + Math.random() * 40}%` : 'auto',
            width: `${particle.size}px`,
            height: particle.type === 'spark' ? `${particle.size}px` : `${particle.size * 1.5}px`,
            background: particle.type === 'fire'
              ? `radial-gradient(ellipse at center, 
                  hsl(45 100% 80%) 0%, 
                  hsl(35 100% 65%) 30%, 
                  hsl(18 100% 50%) 60%, 
                  transparent 100%)`
              : particle.type === 'water'
              ? `radial-gradient(ellipse at center, 
                  hsl(185 100% 85%) 0%, 
                  hsl(195 100% 60%) 40%, 
                  hsl(200 100% 50%) 70%, 
                  transparent 100%)`
              : `radial-gradient(circle, 
                  hsl(45 100% 90%) 0%, 
                  hsl(280 60% 60%) 50%, 
                  transparent 100%)`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            willChange: 'transform, opacity',
          }}
        />
      ))}
      
      {/* Ambient glow layers */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-radial from-fire-primary/8 via-transparent to-transparent blur-2xl" />
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-radial from-water-primary/8 via-transparent to-transparent blur-2xl" />
    </div>
  );
};

export default CinematicParticles;