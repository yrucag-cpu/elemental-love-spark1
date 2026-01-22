import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onEnter: () => void;
}

const HeroSection = ({ onEnter }: HeroSectionProps) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4">
      {/* Mysterious subtitle */}
      <p className="text-water-glow/80 text-lg md:text-xl mb-4 animate-fade-in-up tracking-widest uppercase">
        Wade has something to show you...
      </p>
      
      {/* Main mysterious title */}
      <h1 className="font-script text-5xl md:text-7xl lg:text-8xl text-gradient-fire mb-8 animate-fade-in-up text-center"
          style={{ animationDelay: '0.2s' }}>
        A Journey Awaits
      </h1>
      
      {/* Ember & Wade reference */}
      <p className="text-muted-foreground text-center max-w-md mb-12 animate-fade-in-up"
         style={{ animationDelay: '0.4s' }}>
        Where fire meets water, something magical happens...
      </p>
      
      {/* Enter button */}
      <button
        onClick={onEnter}
        className="group relative px-8 py-4 bg-transparent border-2 border-fire-primary rounded-full 
                   text-fire-glow font-medium text-lg transition-all duration-300
                   hover:bg-fire-primary/20 hover:scale-105 glow-fire
                   animate-fade-in-up"
        style={{ animationDelay: '0.6s' }}
      >
        Enter Elemental City
        <span className="absolute inset-0 rounded-full bg-fire-primary/10 animate-pulse-glow" />
      </button>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;
