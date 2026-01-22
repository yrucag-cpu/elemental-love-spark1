import { Heart } from 'lucide-react';
import emberImage from '@/assets/ember.png';
import wadeImage from '@/assets/wade.png';

const EnhancedLetter = () => {
  return (
    <section className="relative min-h-screen py-20 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-fire-deep/5 to-background" />
      
      {/* Floating embers */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-fire-glow animate-float-up"
          style={{ left: `${20 + Math.random() * 60}%`, bottom: '-5%', animationDelay: `${Math.random() * 5}s` }}
        />
      ))}
      
      <div className="relative z-10 container mx-auto px-4 max-w-2xl">
        <h2 className="text-4xl sm:text-5xl font-script text-gradient-fire text-center mb-12">A Letter for You</h2>
        
        {/* Parchment letter */}
        <div className="relative">
          {/* Fire edge glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-fire-primary via-fire-glow to-fire-primary rounded-lg opacity-50 blur-sm animate-pulse-glow" />
          
          <div className="relative parchment rounded-lg p-8 sm:p-12">
            <p className="font-script text-2xl sm:text-3xl leading-relaxed mb-6">
              Dear Mangai,
            </p>
            <p className="leading-relaxed mb-4 text-lg">
              Like Ember and Wade, we were never supposed to work. Fire and water, 
              opposites in every way. But somehow, against all odds, we found our way to each other.
            </p>
            <p className="leading-relaxed mb-4 text-lg">
              You taught me that love doesn't follow rules. It doesn't care about 
              what's "supposed" to happen. It just... happens. Beautifully. Unexpectedly. Perfectly.
            </p>
            <p className="leading-relaxed mb-6 text-lg">
              Every moment with you feels like that scene where they touch for the first time – 
              electric, impossible, and absolutely magical.
            </p>
            <p className="font-script text-2xl text-right">
              Forever your Wade,
              <br />
              <span className="flex items-center justify-end gap-2 mt-2">
                With love <Heart className="w-5 h-5 text-fire-deep fill-fire-deep inline" />
              </span>
            </p>
          </div>
        </div>
        
        {/* Character images */}
        <div className="flex justify-center gap-8 mt-8">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-radial from-fire-glow/40 to-transparent blur-lg animate-pulse-glow" />
            <img 
              src={emberImage} 
              alt="Ember" 
              className="relative w-16 h-16 sm:w-20 sm:h-20 object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-radial from-water-glow/40 to-transparent blur-lg animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
            <img 
              src={wadeImage} 
              alt="Wade" 
              className="relative w-16 h-16 sm:w-20 sm:h-20 object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedLetter;
