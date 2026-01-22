import { useState } from 'react';
import { Cake, Sparkles } from 'lucide-react';

const BlazesBakery = () => {
  const [stage, setStage] = useState(0);
  const [wish, setWish] = useState('');
  const [candlesBlown, setCandlesBlown] = useState(false);

  const blowCandles = () => {
    setCandlesBlown(true);
    setTimeout(() => setStage(stage + 1), 1500);
  };

  return (
    <section className="relative min-h-screen py-20 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-fire-deep/5 to-background" />
      
      <div className="relative z-10 container mx-auto px-4 max-w-2xl text-center">
        <h2 className="text-4xl sm:text-5xl font-script text-gradient-fire mb-4">Blaze's Bakery</h2>
        <p className="text-muted-foreground mb-12">A special treat awaits...</p>
        
        {stage === 0 && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="relative mx-auto w-64 h-64">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-32 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-500 rounded-t-full rounded-b-lg relative">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-4">
                    {[0,1,2].map(i => (
                      <div key={i} className="w-2 h-8 bg-gradient-to-t from-amber-200 to-amber-100 rounded-full relative">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-6 bg-gradient-to-t from-fire-primary to-fire-glow rounded-full animate-flame-dance" />
                      </div>
                    ))}
                  </div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-2xl">🎂</div>
                </div>
              </div>
            </div>
            <p className="text-lg text-foreground/80">Wade prepared a special birthday cake!</p>
            <button onClick={() => setStage(1)} className="px-8 py-3 rounded-full glass-fire text-fire-glow hover:bg-fire-primary/20 transition-colors">
              Make a Wish
            </button>
          </div>
        )}

        {stage === 1 && (
          <div className="space-y-6 animate-fade-in-up">
            <Sparkles className="w-12 h-12 text-fire-glow mx-auto animate-sparkle" />
            <p className="text-xl">Close your eyes and make a wish...</p>
            <input
              type="text"
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Type your wish (keep it secret!)"
              className="w-full max-w-md mx-auto px-6 py-3 rounded-full bg-muted/50 border border-fire-primary/30 text-center focus:outline-none focus:border-fire-primary"
            />
            <button onClick={() => setStage(2)} className="px-8 py-3 rounded-full glass-fire text-fire-glow hover:bg-fire-primary/20 transition-colors">
              I Made My Wish ✨
            </button>
          </div>
        )}

        {stage === 2 && !candlesBlown && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="relative mx-auto w-64 h-48">
              <Cake className="w-32 h-32 text-pink-400 mx-auto" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 flex gap-6">
                {[0,1,2].map(i => (
                  <div key={i} className="w-4 h-8 bg-gradient-to-t from-fire-primary to-fire-glow rounded-full animate-flame-dance" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
            <p className="text-xl">Now blow out the candles!</p>
            <button onClick={blowCandles} className="px-8 py-4 rounded-full bg-gradient-to-r from-fire-primary to-water-primary text-white font-medium hover:opacity-90 transition-opacity animate-pulse-glow">
              🌬️ Blow!
            </button>
          </div>
        )}

        {stage === 2 && candlesBlown && (
          <div className="space-y-6 animate-scale-in-bounce">
            <div className="text-6xl">🎉</div>
            <p className="text-2xl font-script text-gradient-combined">Your wish is on its way!</p>
          </div>
        )}

        {stage === 3 && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              {["You're amazing 🔥", "Best decision ever 💧", "My favorite person ✨", "Always & forever 💕"].map((msg, i) => (
                <div key={i} className={`p-6 rounded-2xl ${i % 2 === 0 ? 'glass-fire' : 'glass-water'} animate-fade-in-up`} style={{ animationDelay: `${i * 0.2}s` }}>
                  <p className="font-script text-lg">{msg}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlazesBakery;
