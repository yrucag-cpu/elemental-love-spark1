import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CinematicParticles from '@/components/CinematicParticles';
import MemoryCanals from '@/components/MemoryCanals';
import SparkArchive from '@/components/SparkArchive';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

const Memories = () => {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [showRainbowTransition, setShowRainbowTransition] = useState(false);

  const handleBack = () => {
    playSound('click');
    navigate('/bakery');
  };

  const handleContinueToGarden = () => {
    playSound('click');
    setShowRainbowTransition(true);
    setTimeout(() => {
      navigate('/garden');
    }, 2000);
  };

  // Rainbow Transition Component
  const RainbowTransition = () => (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes sunlight-beam {
          0% { opacity: 0; transform: scaleY(0); }
          30% { opacity: 1; transform: scaleY(1); }
          100% { opacity: 0.8; transform: scaleY(1.2); }
        }
        @keyframes water-mist-rise {
          0% { opacity: 0; transform: translateY(100%) scale(0.5); }
          50% { opacity: 0.8; transform: translateY(0%) scale(1); }
          100% { opacity: 0.3; transform: translateY(-50%) scale(1.5); }
        }
        @keyframes rainbow-arc {
          0% { opacity: 0; transform: scale(0) rotate(-45deg); }
          50% { opacity: 1; transform: scale(1) rotate(0deg); }
          100% { opacity: 0.9; transform: scale(1.5) rotate(10deg); }
        }
        @keyframes color-spread {
          0% { opacity: 0; transform: scale(0); }
          100% { opacity: 1; transform: scale(50); }
        }
      `}</style>
      
      {/* Sunlight beams from top */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`sun-${i}`}
          className="absolute top-0 w-20 origin-top"
          style={{
            left: `${10 + i * 11}%`,
            height: '100vh',
            background: 'linear-gradient(to bottom, rgba(255,223,100,0.6), rgba(255,200,50,0.3), transparent)',
            animation: 'sunlight-beam 1.5s ease-out forwards',
            animationDelay: `${i * 0.08}s`,
          }}
        />
      ))}
      
      {/* Water mist from bottom */}
      {[...Array(12)].map((_, i) => (
        <div
          key={`mist-${i}`}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${5 + i * 8}%`,
            width: 80 + Math.random() * 60,
            height: 80 + Math.random() * 60,
            background: `radial-gradient(circle, hsl(var(--water-glow)/0.6), transparent)`,
            animation: 'water-mist-rise 1.5s ease-out forwards',
            animationDelay: `${0.2 + i * 0.05}s`,
            filter: 'blur(10px)',
          }}
        />
      ))}
      
      {/* Rainbow arc */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[75vw] rounded-t-full"
        style={{
          background: 'conic-gradient(from 180deg at 50% 100%, #FF0000, #FF7F00, #FFFF00, #00FF00, #0000FF, #4B0082, #9400D3, transparent)',
          animation: 'rainbow-arc 2s ease-out forwards',
          animationDelay: '0.5s',
          opacity: 0,
        }}
      />
      
      {/* Center flash */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white"
        style={{
          animation: 'color-spread 1.5s ease-out 0.8s forwards',
        }}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-gradient text-foreground overflow-x-hidden relative">
      {/* Enhanced background with ambient effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-water-deep/10 via-transparent to-fire-deep/10" />
        
      {/* Subtle ambient orbs */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-24 h-24 rounded-full animate-float-slow opacity-30"
            style={{
              left: `${20 + i * 30}%`,
              top: `${30 + (i % 2) * 20}%`,
              background: i % 2 === 0 
                ? 'radial-gradient(circle, hsl(var(--water-primary)/0.08), transparent)'
                : 'radial-gradient(circle, hsl(var(--fire-primary)/0.08), transparent)',
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>
      
      <CinematicParticles />
      {showRainbowTransition && <RainbowTransition />}
      
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="fixed top-4 left-4 z-50 p-3 rounded-full glass-dark hover:bg-white/10 transition-all duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 text-foreground/80 group-hover:text-foreground transition-colors" />
      </button>
      
      {/* Page Title Header */}
      <div className="relative z-10 pt-20 pb-8 text-center">
        <div className="inline-flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-water-glow animate-pulse" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-script text-gradient-combined">
            Precious Memories
          </h1>
          <Sparkles className="w-6 h-6 text-fire-glow animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          A collection of beautiful moments we've shared together
        </p>
        
        {/* Decorative line */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-water-primary/50" />
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-fire-primary/50" />
        </div>
      </div>
      
      {/* Memory Canals */}
      <MemoryCanals />
      
      {/* Spark Archive */}
      <SparkArchive />
      
      {/* Continue to Garden */}
      <section className="relative py-20 flex items-center justify-center">
        <div className="text-center space-y-6">
          <p className="text-muted-foreground text-sm">Ready to continue your journey?</p>
          <button
            onClick={handleContinueToGarden}
            className="group flex items-center gap-3 px-8 py-4 rounded-full glass-water hover:bg-water-primary/20 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--water-primary)/0.3)]"
          >
            <span className="text-lg font-script text-gradient-water">Continue to the Garden</span>
            <ArrowRight className="w-5 h-5 text-water-glow group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Memories;
