import { useEffect, useState } from 'react';

interface EmberCharacterProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
}

const EmberCharacter = ({ className = "", size = 'lg', animate = true }: EmberCharacterProps) => {
  const [flames, setFlames] = useState<{ id: number; x: number; delay: number }[]>([]);
  
  const sizeMap = {
    sm: 'w-24 h-32',
    md: 'w-32 h-44',
    lg: 'w-48 h-64',
    xl: 'w-64 h-80'
  };

  useEffect(() => {
    if (animate) {
      const newFlames = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: 20 + Math.random() * 60,
        delay: Math.random() * 2
      }));
      setFlames(newFlames);
    }
  }, [animate]);

  return (
    <div className={`relative ${sizeMap[size]} ${className}`}>
      {/* Glow effect behind character */}
      <div className="absolute inset-0 blur-3xl bg-gradient-radial from-fire-glow/50 via-fire-primary/30 to-transparent animate-pulse-glow" />
      
      {/* Ember body - stylized fire person silhouette */}
      <svg 
        viewBox="0 0 100 140" 
        className="w-full h-full relative z-10"
        style={{ filter: 'drop-shadow(0 0 20px hsl(18 100% 50% / 0.6))' }}
      >
        <defs>
          <linearGradient id="emberBody" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="hsl(5 100% 45%)" />
            <stop offset="40%" stopColor="hsl(18 100% 50%)" />
            <stop offset="70%" stopColor="hsl(35 100% 60%)" />
            <stop offset="100%" stopColor="hsl(45 100% 75%)" />
          </linearGradient>
          <linearGradient id="emberGlow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="hsl(18 100% 50%)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(45 100% 70%)" stopOpacity="0.4" />
          </linearGradient>
          <filter id="emberBlur">
            <feGaussianBlur stdDeviation="1" />
          </filter>
        </defs>
        
        {/* Main body - fire person shape */}
        <path
          d="M50 130 
             C35 130 25 120 25 105 
             L25 70
             C25 60 30 55 35 50
             C30 45 28 35 35 25
             C40 18 45 15 50 10
             C55 15 60 18 65 25
             C72 35 70 45 65 50
             C70 55 75 60 75 70
             L75 105
             C75 120 65 130 50 130 Z"
          fill="url(#emberBody)"
          className={animate ? "animate-flame-dance" : ""}
        />
        
        {/* Inner glow */}
        <path
          d="M50 125 
             C38 125 30 117 30 105 
             L30 72
             C30 65 33 60 38 55
             C34 50 32 42 38 33
             C42 27 46 24 50 20
             C54 24 58 27 62 33
             C68 42 66 50 62 55
             C67 60 70 65 70 72
             L70 105
             C70 117 62 125 50 125 Z"
          fill="url(#emberGlow)"
          filter="url(#emberBlur)"
          className={animate ? "animate-flame-dance" : ""}
          style={{ animationDelay: '0.1s' }}
        />
        
        {/* Eyes */}
        <ellipse cx="42" cy="55" rx="4" ry="5" fill="hsl(0 0% 10%)" />
        <ellipse cx="58" cy="55" rx="4" ry="5" fill="hsl(0 0% 10%)" />
        <ellipse cx="43" cy="54" rx="1.5" ry="2" fill="hsl(45 100% 90%)" />
        <ellipse cx="59" cy="54" rx="1.5" ry="2" fill="hsl(45 100% 90%)" />
        
        {/* Gentle smile */}
        <path
          d="M43 70 Q50 77 57 70"
          fill="none"
          stroke="hsl(0 0% 15%)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      
      {/* Floating flame particles */}
      {animate && flames.map((flame) => (
        <div
          key={flame.id}
          className="absolute w-2 h-3 rounded-full animate-float-up"
          style={{
            left: `${flame.x}%`,
            bottom: '20%',
            background: `radial-gradient(ellipse, hsl(35 100% 70%), hsl(18 100% 50%), transparent)`,
            animationDelay: `${flame.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
            filter: 'blur(1px)',
          }}
        />
      ))}
    </div>
  );
};

export default EmberCharacter;
