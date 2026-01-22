import { useState } from 'react';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';

const sparks = [
  { id: 1, text: "Your laugh that lights up every room", emoji: "✨" },
  { id: 2, text: "How you care so deeply about everything", emoji: "💫" },
  { id: 3, text: "The way you see the world differently", emoji: "🌟" },
  { id: 4, text: "Your strength even when things are hard", emoji: "💪" },
  { id: 5, text: "Being completely myself when I'm with you", emoji: "🔥" },
];

const SparkArchive = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [sparkBurst, setSparkBurst] = useState(false);

  const handleNext = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setSparkBurst(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % sparks.length);
      setIsFlipping(false);
    }, 300);
    setTimeout(() => setSparkBurst(false), 600);
  };

  const handlePrev = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setSparkBurst(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + sparks.length) % sparks.length);
      setIsFlipping(false);
    }, 300);
    setTimeout(() => setSparkBurst(false), 600);
  };

  return (
    <section className="relative min-h-screen py-20 flex items-center justify-center overflow-hidden">
      {/* Fire background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-fire-deep/10 to-background" />
      
      {/* Ambient fire glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-radial from-fire-primary/20 via-fire-deep/10 to-transparent blur-3xl" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-script text-gradient-fire mb-4">
            Spark Archive
          </h2>
          <p className="text-muted-foreground text-lg">
            Things that make you absolutely special...
          </p>
        </div>
        
        {/* Card stack */}
        <div className="relative max-w-md mx-auto h-96">
          {/* Spark burst effect */}
          {sparkBurst && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-fire-glow"
                  style={{
                    animation: 'confetti 0.6s ease-out forwards',
                    transform: `rotate(${i * 30}deg) translateY(-50px)`,
                  }}
                />
              ))}
            </div>
          )}
          
          {/* Background cards (stack effect) */}
          <div className="absolute inset-4 glass-fire rounded-3xl transform rotate-6 opacity-30" />
          <div className="absolute inset-2 glass-fire rounded-3xl transform -rotate-3 opacity-50" />
          
          {/* Main card */}
          <div 
            className={`relative h-full glass-fire rounded-3xl p-8 flex flex-col items-center justify-center text-center transform transition-all duration-300 ${
              isFlipping ? 'scale-95 opacity-50 rotate-y-90' : 'scale-100 opacity-100'
            }`}
          >
            {/* Fire edge animation */}
            <div className="absolute inset-0 rounded-3xl animate-border-fire overflow-hidden">
              <div className="absolute inset-[2px] rounded-3xl bg-card" />
            </div>
            
            {/* Card content */}
            <div className="relative z-10">
              <div className="mb-6">
                <Flame className="w-12 h-12 text-fire-glow mx-auto animate-flame-dance" />
              </div>
              
              <span className="text-4xl mb-4 block">{sparks[currentIndex].emoji}</span>
              
              <p className="text-2xl sm:text-3xl font-script text-fire-glow leading-relaxed">
                {sparks[currentIndex].text}
              </p>
              
              {/* Card number */}
              <div className="mt-8 text-sm text-muted-foreground">
                {currentIndex + 1} / {sparks.length}
              </div>
            </div>
          </div>
          
          {/* Navigation buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-16 p-3 rounded-full glass-fire hover:bg-fire-primary/30 transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 text-fire-glow group-hover:text-fire-primary transition-colors" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-16 p-3 rounded-full glass-fire hover:bg-fire-primary/30 transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 text-fire-glow group-hover:text-fire-primary transition-colors" />
          </button>
        </div>
        
        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {sparks.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setSparkBurst(true);
                setCurrentIndex(index);
                setTimeout(() => setSparkBurst(false), 600);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-8 bg-fire-primary' 
                  : 'bg-fire-primary/30 hover:bg-fire-primary/50'
              }`}
            />
          ))}
        </div>
      </div>
      
      {/* Floating embers */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-fire-glow animate-float-up"
          style={{
            left: `${10 + Math.random() * 80}%`,
            bottom: '-5%',
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 5}s`,
          }}
        />
      ))}
    </section>
  );
};

export default SparkArchive;
