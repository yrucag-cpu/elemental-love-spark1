import { Heart } from 'lucide-react';

interface FireWaterCakeProps {
  chosenPath: 'candles' | 'heartsticks';
  isBlowing?: boolean;
  candlesBlown?: boolean;
}

const FireWaterCake = ({ chosenPath, isBlowing = false, candlesBlown = false }: FireWaterCakeProps) => {
  return (
    <div className="relative w-64 sm:w-80 mx-auto">
      <style>{`
        @keyframes flame-flicker {
          0%, 100% { transform: scaleY(1) scaleX(1); opacity: 1; }
          25% { transform: scaleY(1.1) scaleX(0.9); opacity: 0.9; }
          50% { transform: scaleY(0.9) scaleX(1.1); opacity: 1; }
          75% { transform: scaleY(1.05) scaleX(0.95); opacity: 0.95; }
        }
        @keyframes cake-glow {
          0%, 100% { box-shadow: 0 0 20px hsl(var(--fire-primary)/0.3), 0 0 40px hsl(var(--water-primary)/0.2); }
          50% { box-shadow: 0 0 40px hsl(var(--fire-primary)/0.5), 0 0 60px hsl(var(--water-primary)/0.3); }
        }
        @keyframes stand-pulse {
          0%, 100% { box-shadow: 0 0 20px hsl(var(--water-glow)/0.5), 0 0 40px hsl(var(--water-cyan)/0.3); }
          50% { box-shadow: 0 0 40px hsl(var(--water-glow)/0.8), 0 0 60px hsl(var(--water-cyan)/0.5); }
        }
        @keyframes swirl-rotate {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .flame-active { animation: flame-flicker 0.3s ease-in-out infinite; }
        .flame-blown { animation: none; opacity: 0; transform: scale(0); transition: all 0.5s ease-out; }
      `}</style>

      {/* Cake glow effect */}
      <div className="absolute inset-0 bg-gradient-radial from-fire-primary/20 via-water-primary/10 to-transparent blur-3xl scale-150 animate-pulse-glow" />
      
      {/* Main cake structure */}
      <div className="relative flex flex-col items-center">
        
        {/* Decorations on top - Candles or Love Sticks */}
        <div className="relative h-20 flex items-end justify-center gap-4 sm:gap-6 z-20">
          {chosenPath === 'candles' ? (
            // Candles with flames
            [...Array(3)].map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                {/* Flame */}
                <div 
                  className={`w-4 h-6 rounded-full ${candlesBlown ? 'flame-blown' : 'flame-active'}`}
                  style={{
                    background: 'linear-gradient(to top, hsl(var(--fire-deep)), hsl(var(--fire-primary)), hsl(var(--fire-glow)))',
                    animationDelay: `${i * 0.15}s`,
                    boxShadow: candlesBlown ? 'none' : '0 0 10px hsl(var(--fire-glow)), 0 -5px 15px hsl(var(--fire-primary)/0.5)',
                  }}
                />
                {/* Candle stick */}
                <div 
                  className="w-3 h-12 rounded-full"
                  style={{
                    background: 'linear-gradient(to bottom, #FFE4E1, #FFC0CB, #FFB6C1)',
                  }}
                />
              </div>
            ))
          ) : (
            // Heart sticks with hearts
            [...Array(3)].map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <Heart 
                  className={`w-5 h-5 fill-current animate-heartbeat ${candlesBlown ? 'opacity-50' : ''}`}
                  style={{
                    color: i % 2 === 0 ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))',
                    animationDelay: `${i * 0.3}s`,
                    filter: candlesBlown ? 'none' : `drop-shadow(0 0 8px ${i % 2 === 0 ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))'})`,
                  }}
                />
                <div 
                  className="w-1.5 h-14 rounded-full"
                  style={{
                    background: i % 2 === 0 
                      ? 'linear-gradient(to bottom, hsl(var(--fire-glow)), hsl(var(--fire-primary)))' 
                      : 'linear-gradient(to bottom, hsl(var(--water-glow)), hsl(var(--water-primary)))',
                  }}
                />
              </div>
            ))
          )}
        </div>

        {/* Cake Top Layer - Frosting swirls */}
        <div 
          className="relative w-full h-8 rounded-t-full -mt-2 z-10"
          style={{
            background: 'linear-gradient(90deg, hsl(var(--water-glow)), hsl(var(--fire-glow)), hsl(var(--water-glow)), hsl(var(--fire-glow)), hsl(var(--water-glow)))',
            backgroundSize: '200% 100%',
            animation: 'swirl-rotate 4s linear infinite',
          }}
        >
          {/* Frosting dollops */}
          <div className="absolute -top-2 left-1/4 w-6 h-6 rounded-full bg-gradient-to-br from-water-glow to-water-primary" />
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-fire-glow to-fire-primary" />
          <div className="absolute -top-2 right-1/4 w-6 h-6 rounded-full bg-gradient-to-br from-water-glow to-water-primary" />
        </div>

        {/* Main Cake Body */}
        <div 
          className="relative w-full h-32 rounded-lg overflow-hidden"
          style={{
            background: 'linear-gradient(to bottom, #FFB6C1, #FF69B4, #FF1493)',
            animation: 'cake-glow 2s ease-in-out infinite',
          }}
        >
          {/* Fire and Water wave pattern overlay */}
          <div className="absolute inset-0 opacity-60">
            {/* Wave stripes */}
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute left-0 right-0 h-5"
                style={{
                  top: `${i * 25}%`,
                  background: i % 2 === 0 
                    ? 'linear-gradient(90deg, transparent, hsl(var(--fire-primary)/0.6), hsl(var(--fire-glow)/0.4), transparent)'
                    : 'linear-gradient(90deg, transparent, hsl(var(--water-primary)/0.6), hsl(var(--water-glow)/0.4), transparent)',
                  transform: `translateX(${i % 2 === 0 ? '-10%' : '10%'})`,
                }}
              />
            ))}
          </div>
          
          {/* Decorative elements on cake */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-around px-4">
            <span className="text-xl drop-shadow-lg">🔥</span>
            <span className="text-xl drop-shadow-lg">💧</span>
            <span className="text-xl drop-shadow-lg">🔥</span>
          </div>
        </div>

        {/* Cake Base Edge */}
        <div 
          className="w-[105%] h-4 rounded-b-lg"
          style={{
            background: 'linear-gradient(to bottom, #FF1493, #C71585)',
          }}
        />

        {/* Glowing Stand */}
        <div 
          className="relative w-[110%] h-6 mt-2 rounded-full overflow-hidden"
          style={{
            background: 'linear-gradient(to bottom, hsl(var(--water-cyan)), hsl(var(--water-glow)))',
            animation: 'stand-pulse 2s ease-in-out infinite',
          }}
        >
          {/* Inner glow rings */}
          <div className="absolute inset-1 rounded-full bg-gradient-to-b from-white/30 to-transparent" />
        </div>
        
        {/* Stand outer glow ring */}
        <div 
          className="w-[115%] h-3 rounded-full -mt-1"
          style={{
            background: 'radial-gradient(ellipse at center, hsl(var(--water-glow)/0.6), transparent)',
          }}
        />
      </div>
    </div>
  );
};

export default FireWaterCake;
