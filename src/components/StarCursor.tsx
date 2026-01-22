import { useEffect, useState, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface ClickSparkle {
  id: number;
  x: number;
  y: number;
  angle: number;
}

const StarCursor = () => {
  const location = useLocation();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [trails, setTrails] = useState<{ x: number; y: number; id: number }[]>([]);
  const [clickSparkles, setClickSparkles] = useState<ClickSparkle[]>([]);
  const trailIdRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const animationFrameRef = useRef<number>();

  // Get colors based on current page
  const getPageColors = useCallback(() => {
    const path = location.pathname;
    
    if (path.includes('bakery')) {
      return {
        primary: 'hsl(18, 100%, 50%)',
        secondary: 'hsl(35, 100%, 65%)',
        glow: 'hsl(45, 100%, 80%)',
        name: 'fire'
      };
    } else if (path.includes('memories')) {
      return {
        primary: 'hsl(195, 100%, 50%)',
        secondary: 'hsl(185, 100%, 60%)',
        glow: 'hsl(185, 100%, 85%)',
        name: 'water'
      };
    } else if (path.includes('garden')) {
      return {
        primary: 'hsl(142, 76%, 36%)',
        secondary: 'hsl(142, 69%, 58%)',
        glow: 'hsl(142, 76%, 73%)',
        name: 'nature'
      };
    } else if (path.includes('finale')) {
      return {
        primary: 'hsl(45, 100%, 50%)',
        secondary: 'hsl(35, 100%, 65%)',
        glow: 'hsl(45, 100%, 85%)',
        name: 'golden'
      };
    } else if (path.includes('games')) {
      return {
        primary: 'hsl(280, 60%, 60%)',
        secondary: 'hsl(320, 70%, 60%)',
        glow: 'hsl(300, 65%, 75%)',
        name: 'accent'
      };
    }
    
    // Default: fire + water gradient
    return {
      primary: 'hsl(18, 100%, 50%)',
      secondary: 'hsl(195, 100%, 50%)',
      glow: 'hsl(280, 60%, 70%)',
      name: 'combined'
    };
  }, [location.pathname]);

  const colors = getPageColors();

  // Throttled mouse move handler
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      // Throttle to ~60fps (16ms)
      if (now - lastMoveTimeRef.current < 16) return;
      lastMoveTimeRef.current = now;

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      animationFrameRef.current = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
        setIsVisible(true);

        // Add trail particle
        trailIdRef.current++;
        const newTrail = { x: e.clientX, y: e.clientY, id: trailIdRef.current };
        setTrails(prev => [...prev.slice(-4), newTrail]);
      });
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Click sparkle effect
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const sparkles: ClickSparkle[] = [];
      const numSparkles = 8;
      
      for (let i = 0; i < numSparkles; i++) {
        sparkles.push({
          id: Date.now() + i,
          x: e.clientX,
          y: e.clientY,
          angle: (i * 360) / numSparkles + (Math.random() * 20 - 10),
        });
      }
      
      setClickSparkles(prev => [...prev, ...sparkles]);
      
      // Remove sparkles after animation
      setTimeout(() => {
        setClickSparkles(prev => prev.filter(s => !sparkles.find(ns => ns.id === s.id)));
      }, 600);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // Clean up old trails
  useEffect(() => {
    const interval = setInterval(() => {
      setTrails(prev => prev.slice(-3));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Hide default cursor globally */}
      <style>{`
        * { cursor: none !important; }
        a, button, [role="button"], input, textarea, select { cursor: none !important; }
      `}</style>

      {/* Click sparkles */}
      {clickSparkles.map((sparkle) => {
        const rad = (sparkle.angle * Math.PI) / 180;
        const distance = 40;
        
        return (
          <div
            key={sparkle.id}
            className="fixed pointer-events-none z-[9998]"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: colors.glow,
                boxShadow: `0 0 8px ${colors.primary}`,
                animation: 'sparkle-burst 0.5s ease-out forwards',
                '--tx': `${Math.cos(rad) * distance}px`,
                '--ty': `${Math.sin(rad) * distance}px`,
              } as React.CSSProperties}
            />
          </div>
        );
      })}

      {/* Trail particles */}
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="fixed pointer-events-none z-[9999]"
          style={{
            left: trail.x,
            top: trail.y,
            transform: 'translate3d(-50%, -50%, 0)',
            opacity: (index + 1) / trails.length * 0.5,
            willChange: 'transform, opacity',
          }}
        >
          <svg
            width={6 + index * 2}
            height={6 + index * 2}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z"
              fill={colors.glow}
              opacity="0.7"
            />
          </svg>
        </div>
      ))}

      {/* Main star cursor */}
      <div
        className="fixed pointer-events-none z-[10000]"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate3d(-50%, -50%, 0)',
          willChange: 'transform',
        }}
      >
        {/* Glow effect */}
        <div 
          className="absolute inset-0 w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
          style={{
            background: `radial-gradient(circle, ${colors.glow}60, transparent)`,
          }}
        />
        
        {/* Star icon */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="relative"
          style={{ 
            filter: `drop-shadow(0 0 4px ${colors.primary})`,
            animation: 'cursor-spin 6s linear infinite',
          }}
        >
          <defs>
            <linearGradient id={`starGrad-${colors.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors.primary} />
              <stop offset="100%" stopColor={colors.secondary} />
            </linearGradient>
          </defs>
          <path
            d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z"
            fill={`url(#starGrad-${colors.name})`}
            stroke={colors.glow}
            strokeWidth="0.5"
          />
        </svg>

        {/* Small sparkle dots */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: colors.glow,
              left: `${Math.cos((i * 2 * Math.PI) / 3) * 14}px`,
              top: `${Math.sin((i * 2 * Math.PI) / 3) * 14}px`,
              opacity: 0.7,
              animation: `sparkle-pulse 1.5s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes sparkle-burst {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
          }
        }
        @keyframes cursor-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes sparkle-pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
      `}</style>
    </>
  );
};

export default StarCursor;