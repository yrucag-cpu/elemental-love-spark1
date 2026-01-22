import { Heart } from 'lucide-react';

const ElementalGarden = () => {
  return (
    <section className="relative min-h-screen py-20 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-city-purple/10 to-background" />
      
      {/* Floating elements */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className={`absolute w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-fire-glow' : 'bg-water-glow'} animate-sparkle`}
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-4xl sm:text-5xl font-script text-gradient-combined mb-8">The Elemental Garden</h2>
        
        {/* Tree with engraving */}
        <div className="relative mx-auto w-64 h-80 mb-8">
          {/* Tree trunk */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-32 bg-gradient-to-t from-amber-900 to-amber-800 rounded-t-lg">
            {/* Heart engraving */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center">
              <Heart className="w-10 h-10 text-pink-400 fill-pink-400/30 animate-heartbeat" />
            </div>
          </div>
          
          {/* Tree foliage - fire side */}
          <div className="absolute top-0 left-0 w-32 h-48 bg-gradient-to-br from-fire-glow/60 via-fire-primary/50 to-transparent rounded-full blur-sm" />
          
          {/* Tree foliage - water side */}
          <div className="absolute top-0 right-0 w-32 h-48 bg-gradient-to-bl from-water-glow/60 via-water-primary/50 to-transparent rounded-full blur-sm" />
          
          {/* Center blend */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-24 h-36 bg-gradient-to-b from-accent/40 to-transparent rounded-full blur-md" />
        </div>
        
        <p className="text-xl font-script text-foreground/80 mb-4">
          Mangai ❤️ Wade
        </p>
        <p className="text-muted-foreground max-w-md mx-auto">
          In this garden where fire and water grow together,
          our love blooms eternal.
        </p>
        
        {/* Fire flowers */}
        <div className="flex justify-center gap-8 mt-12">
          {[0,1,2].map(i => (
            <div key={i} className="w-8 h-8 bg-gradient-to-t from-fire-deep to-fire-glow rounded-full animate-pulse-glow" style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
          {[0,1,2].map(i => (
            <div key={i+3} className="w-8 h-8 bg-gradient-to-t from-water-deep to-water-glow rounded-full animate-pulse-glow" style={{ animationDelay: `${i * 0.3 + 0.15}s` }} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ElementalGarden;
