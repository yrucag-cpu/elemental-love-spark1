import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import ElementCitySilhouette from './ElementCitySilhouette';
import emberImage from '@/assets/ember.png';
import wadeImage from '@/assets/wade.png';

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  type: 'heart' | 'sparkle' | 'star';
}

const MAX_PARTICLES = 15;

const GrandFinale = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [particles, setParticles] = useState<HeartParticle[]>([]);
  const lastClickRef = useRef(0);
  const particleIdRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  // Pre-calculated particle configs for performance
  const particleColors = useMemo(() => [
    'hsl(var(--fire-glow))', 
    'hsl(var(--water-glow))', 
    'hsl(var(--accent))', 
    '#FF69B4', 
    '#FFD700'
  ], []);

  const particleTypes = useMemo(() => ['heart', 'sparkle', 'star'] as const, []);

  const handleHeartClick = useCallback(() => {
    // Debounce rapid clicks - 100ms minimum
    const now = Date.now();
    if (now - lastClickRef.current < 100) return;
    lastClickRef.current = now;

    setLikeCount(prev => prev + 1);
    
    // Generate fewer particles with simpler config
    const newParticles: HeartParticle[] = Array.from({ length: 8 }, (_, i) => ({
      id: ++particleIdRef.current,
      x: 50 + (Math.random() - 0.5) * 30,
      y: 75 + (Math.random() - 0.5) * 15,
      size: 14 + Math.random() * 16,
      color: particleColors[Math.floor(Math.random() * particleColors.length)],
      delay: i * 0.04,
      type: particleTypes[Math.floor(Math.random() * particleTypes.length)],
    }));
    
    // Limit total particles
    setParticles(prev => {
      const combined = [...prev, ...newParticles];
      return combined.slice(-MAX_PARTICLES);
    });
    
    // Use requestAnimationFrame for smoother cleanup
    requestAnimationFrame(() => {
      setTimeout(() => {
        setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
      }, 1500);
    });
  }, [particleColors, particleTypes]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-8">
      <style>{`
        @keyframes heart-float {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-120px) scale(0); opacity: 0; }
        }
        @keyframes sparkle-pop {
          0% { transform: scale(0); opacity: 1; }
          50% { transform: scale(1.3); opacity: 1; }
          100% { transform: scale(0) translateY(-80px); opacity: 0; }
        }
        @keyframes heart-ripple {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        @keyframes stagger-in {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes ember-glow {
          0%, 100% { 
            filter: drop-shadow(0 0 15px hsl(var(--fire-primary))) drop-shadow(0 0 30px hsl(var(--fire-glow)/0.6)); 
          }
          50% { 
            filter: drop-shadow(0 0 25px hsl(var(--fire-primary))) drop-shadow(0 0 50px hsl(var(--fire-glow)/0.8)); 
          }
        }
        @keyframes wade-glow {
          0%, 100% { 
            filter: drop-shadow(0 0 15px hsl(var(--water-primary))) drop-shadow(0 0 30px hsl(var(--water-glow)/0.6)); 
          }
          50% { 
            filter: drop-shadow(0 0 25px hsl(var(--water-primary))) drop-shadow(0 0 50px hsl(var(--water-glow)/0.8)); 
          }
        }
        .particle-heart { 
          animation: heart-float 1.2s ease-out forwards;
          will-change: transform, opacity;
          contain: layout style;
        }
        .particle-sparkle { 
          animation: sparkle-pop 1s ease-out forwards;
          will-change: transform, opacity;
          contain: layout style;
        }
        
        /* Mobile landscape detection */
        @media (orientation: landscape) and (max-height: 500px) {
          .mobile-landscape-layout {
            flex-direction: row !important;
          }
          .mobile-landscape-layout .character-container {
            width: 120px !important;
            height: 120px !important;
          }
          .mobile-landscape-layout .content-center {
            max-width: 50% !important;
          }
        }
      `}</style>

      <div className="absolute inset-0 bg-city-gradient" />
      
      {/* Optimized confetti - fewer particles */}
      {isVisible && Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className={`absolute w-2 h-2 ${i % 2 === 0 ? 'bg-fire-glow' : 'bg-water-glow'} animate-confetti`}
          style={{
            left: `${Math.random() * 100}%`,
            top: '-5%',
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}

      {/* Optimized heart burst particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute pointer-events-none z-50 ${
            particle.type === 'sparkle' ? 'particle-sparkle' : 'particle-heart'
          }`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            fontSize: particle.size,
            color: particle.color,
            animationDelay: `${particle.delay}s`,
          }}
        >
          {particle.type === 'heart' ? '❤️' : particle.type === 'sparkle' ? '✨' : '⭐'}
        </div>
      ))}
      
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-60">
        <ElementCitySilhouette />
      </div>
      
      {/* Main content - Landscape responsive layout */}
      <div className={`relative z-20 w-full max-w-7xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Desktop/Landscape: Horizontal layout - Characters clearly on sides, content center */}
        <div className="hidden lg:flex items-center justify-center gap-12 xl:gap-20 px-4">
          {/* Ember - Left side - LARGER and more visible */}
          <div 
            className="relative flex-shrink-0"
            style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '0.2s', opacity: 0 }}
          >
            <div className="absolute -inset-8 bg-gradient-radial from-fire-glow/60 to-transparent blur-2xl animate-pulse-glow" />
            <img 
              src={emberImage} 
              alt="Ember" 
              className="relative w-56 h-56 xl:w-72 xl:h-72 object-contain"
              style={{ animation: 'ember-glow 2s ease-in-out infinite' }}
            />
          </div>
          
          {/* Center content with background panel for visibility */}
          <div 
            className="flex flex-col items-center text-center px-8 py-6 rounded-3xl bg-background/40 backdrop-blur-sm"
          >
            <h1 
              className="text-6xl xl:text-8xl font-script mb-4"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '0.6s', opacity: 0 }}
            >
              <span className="text-gradient-fire drop-shadow-lg">Happy</span>
              {' '}
              <span className="text-gradient-water drop-shadow-lg">Birthday</span>
            </h1>
            
            <h2 
              className="text-5xl xl:text-7xl font-script text-gradient-combined mb-6 drop-shadow-lg"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '0.8s', opacity: 0 }}
            >
              Mangai! 🎉
            </h2>
            
            <p 
              className="text-xl xl:text-2xl text-foreground max-w-lg mx-auto mb-8 font-medium"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '1s', opacity: 0 }}
            >
              🔥 From your Wade, with all the love in the world 💧
            </p>
            
            {/* Interactive heart button */}
            <div 
              className="flex flex-col items-center"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '1.2s', opacity: 0 }}
            >
              <button
                onClick={handleHeartClick}
                className="relative w-28 h-28 xl:w-32 xl:h-32 rounded-full bg-gradient-to-r from-fire-primary via-accent to-water-primary flex items-center justify-center text-5xl cursor-pointer transition-transform duration-150 hover:scale-110 active:scale-95 shadow-[0_0_40px_hsl(var(--accent)/0.5)]"
                style={{
                  animation: likeCount > 0 ? 'heart-ripple 0.3s ease-out' : 'none',
                }}
              >
                <span className="animate-pulse-glow-intense">❤️</span>
              </button>
              
              {likeCount > 0 && (
                <p className="mt-4 text-lg font-script text-gradient-combined animate-fade-in">
                  {likeCount} {likeCount === 1 ? 'love' : 'loves'} sent! 💕
                </p>
              )}
              
              <p className="mt-2 text-sm text-muted-foreground">
                Tap to send love!
              </p>
            </div>
          </div>
          
          {/* Wade - Right side - LARGER and more visible */}
          <div 
            className="relative flex-shrink-0"
            style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '0.4s', opacity: 0 }}
          >
            <div className="absolute -inset-8 bg-gradient-radial from-water-glow/60 to-transparent blur-2xl animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
            <img 
              src={wadeImage} 
              alt="Wade" 
              className="relative w-56 h-56 xl:w-72 xl:h-72 object-contain"
              style={{ animation: 'wade-glow 2s ease-in-out infinite', animationDelay: '1s' }}
            />
          </div>
        </div>

        {/* Mobile/Portrait: Vertical layout with landscape override */}
        <div className="lg:hidden mobile-landscape-layout flex flex-col items-center">
          {/* Characters Row */}
          <div className="flex flex-row justify-center items-center gap-4 sm:gap-8 md:gap-12 mb-6 sm:mb-8">
            {/* Ember */}
            <div 
              className="relative character-container"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '0.2s', opacity: 0 }}
            >
              <div className="absolute -inset-4 bg-gradient-radial from-fire-glow/60 to-transparent blur-xl animate-pulse-glow" />
              <img 
                src={emberImage} 
                alt="Ember" 
                className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 object-contain"
                style={{ animation: 'ember-glow 2s ease-in-out infinite' }}
              />
            </div>
            
            {/* Heart connector - no circle */}
            <div 
              className="text-2xl md:text-3xl animate-heartbeat"
              style={{ animation: 'stagger-in 0.8s ease-out forwards, heartbeat 1.5s ease-in-out infinite', animationDelay: '0.4s', opacity: 0 }}
            >
              💕
            </div>
            
            {/* Wade */}
            <div 
              className="relative character-container"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '0.6s', opacity: 0 }}
            >
              <div className="absolute -inset-4 bg-gradient-radial from-water-glow/60 to-transparent blur-xl animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
              <img 
                src={wadeImage} 
                alt="Wade" 
                className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 object-contain"
                style={{ animation: 'wade-glow 2s ease-in-out infinite', animationDelay: '1s' }}
              />
            </div>
          </div>
          
          {/* Text content */}
          <div className="text-center px-4 content-center">
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-script mb-3 sm:mb-4"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '0.8s', opacity: 0 }}
            >
              <span className="text-gradient-fire">Happy</span>
              {' '}
              <span className="text-gradient-water">Birthday</span>
            </h1>
            
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl font-script text-gradient-combined mb-4 sm:mb-6"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '1s', opacity: 0 }}
            >
              Mangai! 🎉
            </h2>
            
            <p 
              className="text-base sm:text-lg md:text-xl text-foreground max-w-md mx-auto mb-6 sm:mb-8 font-medium"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '1.2s', opacity: 0 }}
            >
              🔥 From your Wade, with all the love in the world 💧
            </p>
            
            {/* Interactive heart button */}
            <div 
              className="flex flex-col items-center"
              style={{ animation: 'stagger-in 0.8s ease-out forwards', animationDelay: '1.4s', opacity: 0 }}
            >
              <button
                onClick={handleHeartClick}
                className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto rounded-full bg-gradient-to-r from-fire-primary via-accent to-water-primary flex items-center justify-center text-3xl sm:text-4xl cursor-pointer transition-transform duration-150 hover:scale-110 active:scale-95 shadow-[0_0_30px_hsl(var(--accent)/0.5)]"
                style={{
                  animation: likeCount > 0 ? 'heart-ripple 0.3s ease-out' : 'none',
                }}
              >
                <span className="animate-pulse-glow-intense">❤️</span>
              </button>
              
              {likeCount > 0 && (
                <p className="mt-3 text-base sm:text-lg font-script text-gradient-combined animate-fade-in">
                  {likeCount} {likeCount === 1 ? 'love' : 'loves'} sent! 💕
                </p>
              )}
              
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
                Tap to send love!
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background)/0.3)_70%,hsl(var(--background))_100%)]" />

    </section>
  );
};

export default GrandFinale;