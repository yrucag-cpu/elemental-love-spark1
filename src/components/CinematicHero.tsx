import { ChevronDown } from 'lucide-react';
import EmberCharacter from './EmberCharacter';
import WadeCharacter from './WadeCharacter';
import ElementCitySilhouette from './ElementCitySilhouette';

interface CinematicHeroProps {
  onEnter: () => void;
}

const CinematicHero = ({ onEnter }: CinematicHeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep cinematic background */}
      <div className="absolute inset-0 bg-city-gradient" />
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
      
      {/* Left fire glow */}
      <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-radial from-fire-primary/20 via-transparent to-transparent opacity-60" />
      
      {/* Right water glow */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-radial from-water-primary/15 via-transparent to-transparent opacity-60" />
      
      {/* Element City Silhouette */}
      <ElementCitySilhouette className="z-10 opacity-80" />
      
      {/* Main content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {/* Ember Character - Left */}
          <div className="relative cinematic-reveal" style={{ animationDelay: '0.3s' }}>
            <EmberCharacter size="xl" animate />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-fire-glow font-script text-2xl opacity-80">
              Ember
            </div>
          </div>
          
          {/* Center Title Content */}
          <div className="flex flex-col items-center text-center space-y-6 py-8 lg:py-0">
            <p className="text-muted-foreground text-lg cinematic-reveal" style={{ animationDelay: '0.1s' }}>
              Wade has something special for you...
            </p>
            
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-script cinematic-reveal" style={{ animationDelay: '0.4s' }}>
              <span className="text-gradient-fire">A Journey</span>
              <br />
              <span className="text-gradient-water">Awaits</span>
            </h1>
            
            <p className="text-foreground/70 max-w-md text-base sm:text-lg cinematic-reveal" style={{ animationDelay: '0.6s' }}>
              Where fire meets water, where opposites become one,
              <br className="hidden sm:block" />
              a story unfolds just for you.
            </p>
            
            <button
              onClick={onEnter}
              className="group relative mt-8 px-8 py-4 rounded-full overflow-hidden cinematic-reveal"
              style={{ animationDelay: '0.8s' }}
            >
              {/* Button glow background */}
              <div className="absolute inset-0 bg-gradient-to-r from-fire-primary via-accent to-water-primary opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0.5 rounded-full bg-background/90 group-hover:bg-background/70 transition-colors duration-300" />
              
              <span className="relative z-10 flex items-center gap-2 text-lg font-medium text-gradient-combined">
                Enter Elemental City
              </span>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-full border-2 border-transparent bg-clip-padding animate-glow-pulse" />
            </button>
          </div>
          
          {/* Wade Character - Right */}
          <div className="relative cinematic-reveal" style={{ animationDelay: '0.5s' }}>
            <WadeCharacter size="xl" animate />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-water-glow font-script text-2xl opacity-80">
              Wade
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60 scroll-indicator">
        <span className="text-sm text-muted-foreground">Scroll to begin</span>
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
      
      {/* Vignette effect */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background)/0.4)_70%,hsl(var(--background))_100%)]" />
    </section>
  );
};

export default CinematicHero;
