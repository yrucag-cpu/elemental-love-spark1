import { Heart } from 'lucide-react';

const LoveLetterSection = () => {
  return (
    <section className="min-h-screen py-20 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <h2 className="font-script text-4xl md:text-6xl text-center text-gradient-fire mb-12">
          A Letter for You
        </h2>
        
        {/* Parchment-style letter */}
        <div className="relative bg-gradient-to-br from-amber-950/40 via-card to-amber-900/30 
                        rounded-2xl p-8 md:p-12 border border-fire-primary/30
                        shadow-[0_0_40px_hsl(var(--fire-primary)/0.2)]">
          {/* Decorative corner elements */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-fire-glow/50 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-fire-glow/50 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-fire-glow/50 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-fire-glow/50 rounded-br-lg" />
          
          {/* Letter content */}
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <p className="font-script text-2xl text-fire-glow">Dear Mangai,</p>
            
            <p>
              If we were elements, you'd be Ember — intense, beautiful, full of fire 
              that makes everything around you come alive. And I'd be Wade — just trying 
              to be there, to understand, to flow with you through whatever comes.
            </p>
            
            <p>
              Sometimes fire and water seem like opposites. People say they shouldn't mix, 
              that they'd cancel each other out. But in our story, they create something 
              beautiful — steam, warmth, balance. You bring the heat that pushes me to be 
              better, and I hope I bring the calm that helps you feel at peace.
            </p>
            
            <p>
              Every moment with you feels like a little miracle. The way you laugh, 
              the way you care so deeply about everything, the way you see the world 
              with those beautiful eyes — it all reminds me why I'm the luckiest person alive.
            </p>
            
            <p>
              Thank you for being you. For every moment, every laugh, every late night, 
              every adventure, every everything. Thank you for letting me be part of your story.
            </p>
            
            <p className="pt-4">
              Here's to many more chapters together, my Ember.
            </p>
            
            {/* Signature */}
            <div className="pt-6 text-right">
              <p className="font-script text-3xl text-water-glow">Forever your Wade</p>
              <Heart className="inline-block w-6 h-6 text-fire-primary mt-2 animate-pulse-glow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
