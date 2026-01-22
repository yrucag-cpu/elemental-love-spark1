import { useEffect, useState } from 'react';

interface WadeCharacterProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
}

const WadeCharacter = ({ className = "", size = 'lg', animate = true }: WadeCharacterProps) => {
  const [droplets, setDroplets] = useState<{ id: number; x: number; delay: number }[]>([]);
  
  const sizeMap = {
    sm: 'w-24 h-32',
    md: 'w-32 h-44',
    lg: 'w-48 h-64',
    xl: 'w-64 h-80'
  };

  useEffect(() => {
    if (animate) {
      const newDroplets = Array.from({ length: 6 }, (_, i) => ({
        id: i,
        x: 25 + Math.random() * 50,
        delay: Math.random() * 3
      }));
      setDroplets(newDroplets);
    }
  }, [animate]);

  return (
    <div className={`relative ${sizeMap[size]} ${className}`}>
      {/* Glow effect behind character */}
      <div className="absolute inset-0 blur-3xl bg-gradient-radial from-water-glow/40 via-water-primary/20 to-transparent animate-pulse-glow" />
      
      {/* Wade body - stylized water person silhouette */}
      <svg 
        viewBox="0 0 100 140" 
        className="w-full h-full relative z-10"
        style={{ filter: 'drop-shadow(0 0 20px hsl(195 100% 50% / 0.5))' }}
      >
        <defs>
          <linearGradient id="wadeBody" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="hsl(220 80% 45%)" />
            <stop offset="40%" stopColor="hsl(195 100% 50%)" />
            <stop offset="70%" stopColor="hsl(190 100% 65%)" />
            <stop offset="100%" stopColor="hsl(185 100% 80%)" />
          </linearGradient>
          <linearGradient id="wadeInner" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(195 100% 50%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(185 100% 85%)" stopOpacity="0.3" />
          </linearGradient>
          <filter id="wadeBlur">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>
        
        {/* Main body - water person shape (rounder, more fluid) */}
        <path
          d="M50 130 
             C30 130 20 115 20 95 
             L20 65
             C20 50 30 40 40 35
             C35 28 35 18 50 10
             C65 18 65 28 60 35
             C70 40 80 50 80 65
             L80 95
             C80 115 70 130 50 130 Z"
          fill="url(#wadeBody)"
          className={animate ? "animate-water-flow" : ""}
          opacity="0.9"
        />
        
        {/* Inner transparency effect */}
        <path
          d="M50 125 
             C33 125 25 112 25 95 
             L25 67
             C25 55 33 47 42 43
             C38 37 38 28 50 22
             C62 28 62 37 58 43
             C67 47 75 55 75 67
             L75 95
             C75 112 67 125 50 125 Z"
          fill="url(#wadeInner)"
          filter="url(#wadeBlur)"
        />
        
        {/* Highlight/reflection */}
        <ellipse 
          cx="35" 
          cy="50" 
          rx="8" 
          ry="15" 
          fill="hsl(185 100% 90%)" 
          opacity="0.3"
          transform="rotate(-20 35 50)"
        />
        
        {/* Eyes */}
        <ellipse cx="40" cy="55" rx="5" ry="6" fill="hsl(220 60% 20%)" />
        <ellipse cx="60" cy="55" rx="5" ry="6" fill="hsl(220 60% 20%)" />
        <ellipse cx="41" cy="53" rx="2" ry="2.5" fill="hsl(185 100% 95%)" />
        <ellipse cx="61" cy="53" rx="2" ry="2.5" fill="hsl(185 100% 95%)" />
        
        {/* Happy expression */}
        <path
          d="M42 72 Q50 80 58 72"
          fill="none"
          stroke="hsl(220 60% 25%)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        
        {/* Blush marks */}
        <ellipse cx="32" cy="68" rx="4" ry="2" fill="hsl(340 70% 70%)" opacity="0.4" />
        <ellipse cx="68" cy="68" rx="4" ry="2" fill="hsl(340 70% 70%)" opacity="0.4" />
      </svg>
      
      {/* Floating water droplets */}
      {animate && droplets.map((drop) => (
        <div
          key={drop.id}
          className="absolute w-2 h-3 rounded-full animate-float-down"
          style={{
            left: `${drop.x}%`,
            top: '10%',
            background: `radial-gradient(ellipse, hsl(190 100% 80%), hsl(195 100% 50%), transparent)`,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${4 + Math.random() * 2}s`,
            filter: 'blur(0.5px)',
            opacity: 0.7
          }}
        />
      ))}
    </div>
  );
};

export default WadeCharacter;
