import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const BirthdayReveal = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 overflow-hidden">
      {/* Sparkle decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Sparkles
            key={i}
            className="absolute text-fire-glow animate-sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              width: `${16 + Math.random() * 24}px`,
              height: `${16 + Math.random() * 24}px`,
            }}
          />
        ))}
      </div>
      
      {/* Main birthday message */}
      <div className={`text-center transition-all duration-1000 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
      }`}>
        <p className="text-water-glow text-xl md:text-2xl mb-6 tracking-widest uppercase animate-fade-in-up">
          And finally...
        </p>
        
        <h1 
          className="font-script text-6xl md:text-8xl lg:text-9xl text-gradient-fire mb-8 animate-scale-in"
          style={{ animationDelay: '0.3s' }}
        >
          Happy Birthday
        </h1>
        
        <h2 
          className="font-script text-5xl md:text-7xl lg:text-8xl text-gradient-water animate-scale-in"
          style={{ animationDelay: '0.6s' }}
        >
          Mangai
        </h2>
        
        {/* Glowing orb decoration */}
        <div className="mt-12 flex justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <div className="w-4 h-4 rounded-full bg-fire-primary glow-fire animate-pulse-glow" />
          <div className="w-4 h-4 rounded-full bg-water-primary glow-water animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          <div className="w-4 h-4 rounded-full bg-fire-primary glow-fire animate-pulse-glow" style={{ animationDelay: '1s' }} />
        </div>
        
        <p 
          className="mt-12 text-muted-foreground text-lg md:text-xl max-w-md mx-auto animate-fade-in-up"
          style={{ animationDelay: '1.2s' }}
        >
          🔥 From your Wade, with all the love in the world 💧
        </p>
      </div>
    </section>
  );
};

export default BirthdayReveal;
