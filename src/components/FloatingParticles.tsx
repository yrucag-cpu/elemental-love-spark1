import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  type: 'fire' | 'water';
}

const FloatingParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 6,
        size: 4 + Math.random() * 8,
        type: Math.random() > 0.5 ? 'fire' : 'water',
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full animate-float-up ${
            particle.type === 'fire'
              ? 'bg-fire-primary shadow-[0_0_10px_hsl(var(--fire-glow))]'
              : 'bg-water-primary shadow-[0_0_10px_hsl(var(--water-glow))]'
          }`}
          style={{
            left: `${particle.x}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            opacity: particle.type === 'fire' ? 0.8 : 0.6,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
