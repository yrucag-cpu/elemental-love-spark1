import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, Flame, Droplets, Sparkles, Heart, Star, Zap } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

interface ElementMatchProps {
  onBack: () => void;
  onComplete?: () => void;
}

interface Card {
  id: number;
  type: 'fire' | 'water';
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
  isSelecting: boolean;
}

const icons = [
  { icon: 'flame', type: 'fire' as const },
  { icon: 'heart', type: 'fire' as const },
  { icon: 'star', type: 'fire' as const },
  { icon: 'droplet', type: 'water' as const },
  { icon: 'sparkle', type: 'water' as const },
  { icon: 'zap', type: 'water' as const },
];

const IconComponent = ({ icon, className }: { icon: string; className?: string }) => {
  switch (icon) {
    case 'flame': return <Flame className={className} />;
    case 'heart': return <Heart className={className} />;
    case 'star': return <Star className={className} />;
    case 'droplet': return <Droplets className={className} />;
    case 'sparkle': return <Sparkles className={className} />;
    case 'zap': return <Zap className={className} />;
    default: return <Flame className={className} />;
  }
};

const ElementMatch = ({ onBack, onComplete }: ElementMatchProps) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const { playSound } = useAudio();

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const gameCards: Card[] = [];
    icons.forEach((item, index) => {
      gameCards.push({ id: index * 2, type: item.type, icon: item.icon, isFlipped: false, isMatched: false, isSelecting: false });
      gameCards.push({ id: index * 2 + 1, type: item.type, icon: item.icon, isFlipped: false, isMatched: false, isSelecting: false });
    });
    setCards(gameCards.sort(() => Math.random() - 0.5));
    setFlippedCards([]);
    setMoves(0);
    setIsComplete(false);
  };

  const handleCardClick = useCallback((id: number) => {
    if (flippedCards.length === 2) return;
    
    const card = cards.find(c => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    // Play card flip sound immediately
    playSound('cardFlip');

    // Add selecting animation
    const selectingCards = cards.map(c => 
      c.id === id ? { ...c, isSelecting: true } : c
    );
    setCards(selectingCards);

    // After rotation animation, flip the card
    setTimeout(() => {
      const newCards = cards.map(c => 
        c.id === id ? { ...c, isFlipped: true, isSelecting: false } : c
      );
      setCards(newCards);

      const newFlipped = [...flippedCards, id];
      setFlippedCards(newFlipped);

      if (newFlipped.length === 2) {
        setMoves(m => m + 1);
        const [first, second] = newFlipped;
        const firstCard = newCards.find(c => c.id === first);
        const secondCard = newCards.find(c => c.id === second);

        if (firstCard?.icon === secondCard?.icon) {
          // Play match sound
          playSound('match');
          setTimeout(() => {
            const matchedCards = newCards.map(c => 
              c.id === first || c.id === second ? { ...c, isMatched: true } : c
            );
            setCards(matchedCards);
            setFlippedCards([]);
            
            if (matchedCards.every(c => c.isMatched)) {
              // Play celebration sound
              playSound('celebration');
              setIsComplete(true);
            }
          }, 500);
        } else {
          setTimeout(() => {
            setCards(newCards.map(c => 
              c.id === first || c.id === second ? { ...c, isFlipped: false } : c
            ));
            setFlippedCards([]);
          }, 1000);
        }
      }
    }, 300);
  }, [cards, flippedCards, playSound]);

  const handleContinue = () => {
    playSound('transition');
    setShowTransition(true);
    setTimeout(() => {
      if (onComplete) {
        onComplete();
      } else {
        onBack();
      }
    }, 800);
  };

  return (
    <section className="relative min-h-screen py-20 flex flex-col items-center justify-center overflow-hidden">
      <style>{`
        @keyframes card-select-rotate {
          0% { transform: rotateY(0deg) scale(1); }
          25% { transform: rotateY(90deg) scale(1.1); }
          50% { transform: rotateY(180deg) scale(1.15); }
          75% { transform: rotateY(270deg) scale(1.1); }
          100% { transform: rotateY(360deg) scale(1); }
        }
        @keyframes card-flip {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(180deg); }
        }
        @keyframes card-match-glow {
          0%, 100% { box-shadow: 0 0 20px currentColor; }
          50% { box-shadow: 0 0 40px currentColor; }
        }
        @keyframes water-splash {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        .card-selecting {
          animation: card-select-rotate 0.3s ease-out forwards;
        }
        .card-flipped {
          transform: rotateY(180deg);
        }
        .card-matched {
          animation: card-match-glow 1s ease-in-out infinite;
        }
        .card-container {
          perspective: 1000px;
        }
        .card-inner {
          transform-style: preserve-3d;
          transition: transform 0.4s ease-out;
        }
        .card-front, .card-back {
          backface-visibility: hidden;
        }
        .card-back {
          transform: rotateY(180deg);
        }
        @keyframes water-fire-merge {
          0% { 
            clip-path: circle(0% at 50% 50%);
            opacity: 0;
          }
          50% {
            clip-path: circle(70% at 50% 50%);
            opacity: 1;
          }
          100% { 
            clip-path: circle(150% at 50% 50%);
            opacity: 1;
          }
        }
        .transition-overlay {
          animation: water-fire-merge 0.8s ease-out forwards;
        }
      `}</style>
      
      {/* Transition overlay */}
      {showTransition && (
        <div className="fixed inset-0 z-[100] transition-overlay bg-gradient-to-br from-water-primary via-accent to-fire-primary" />
      )}
      
      <div className="absolute inset-0 bg-gradient-to-b from-water-deep/10 via-background to-water-deep/10" />
      
      {/* Water ambient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-water-glow/30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `water-splash 3s ease-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <div className="text-center">
            <h2 className="text-3xl font-script text-gradient-water">Element Match</h2>
            <p className="text-sm text-muted-foreground">Moves: {moves}</p>
          </div>
          <button
            onClick={initGame}
            className="px-4 py-2 rounded-full glass-water text-sm hover:bg-water-primary/20 transition-colors"
          >
            Reset
          </button>
        </div>

        {/* Game grid */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4">
          {cards.map((card) => (
            <div key={card.id} className="card-container aspect-square">
              <button
                onClick={() => handleCardClick(card.id)}
                className={`w-full h-full rounded-2xl transition-all duration-300 ${
                  card.isSelecting ? 'card-selecting' : ''
                } ${
                  card.isFlipped || card.isMatched
                    ? card.type === 'fire' 
                      ? 'glass-fire' 
                      : 'glass-water'
                    : 'glass-dark hover:scale-105 hover:rotate-3'
                } ${card.isMatched ? 'card-matched opacity-80' : ''}`}
                disabled={card.isMatched || card.isSelecting}
                style={{
                  color: card.type === 'fire' ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))'
                }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {(card.isFlipped || card.isMatched) ? (
                    <div className="animate-scale-in">
                      <IconComponent 
                        icon={card.icon} 
                        className={`w-8 h-8 sm:w-10 sm:h-10 ${
                          card.type === 'fire' ? 'text-fire-glow animate-flame-dance' : 'text-water-glow animate-water-flow'
                        }`}
                      />
                      {/* Match effect particles */}
                      {card.isMatched && (
                        <div className="absolute inset-0 pointer-events-none">
                          {[...Array(6)].map((_, i) => (
                            <div
                              key={i}
                              className={`absolute w-1.5 h-1.5 rounded-full ${
                                card.type === 'fire' ? 'bg-fire-glow' : 'bg-water-glow'
                              }`}
                              style={{
                                top: '50%',
                                left: '50%',
                                animation: `float-up 1.5s ease-out infinite`,
                                animationDelay: `${i * 0.2}s`,
                                transform: `rotate(${i * 60}deg) translateY(-20px)`
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-muted/30 flex items-center justify-center">
                      <span className="text-muted-foreground/50 text-2xl">?</span>
                    </div>
                  )}
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Win message */}
        {isComplete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md">
            <div className="text-center animate-scale-in-bounce">
              <div className="text-6xl mb-6">💕</div>
              <h3 className="text-4xl font-script text-gradient-combined mb-4">
                You matched them all!
              </h3>
              <p className="text-xl text-muted-foreground mb-8">
                Just like Ember & Wade 🔥💧
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Completed in {moves} moves
              </p>
              <button
                onClick={handleContinue}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-fire-primary to-water-primary text-white font-medium hover:opacity-90 transition-opacity hover:scale-105 active:scale-95"
              >
                Continue Journey ✨
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ElementMatch;
