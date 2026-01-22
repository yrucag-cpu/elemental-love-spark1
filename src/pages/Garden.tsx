import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, X, ArrowLeft, Sparkles, Flame, Droplets, Star } from 'lucide-react';
import Garden3D from '@/components/Garden3D';
import emberImage from '@/assets/ember.png';
import wadeImage from '@/assets/wade.png';
import { useAudio } from '@/hooks/useAudio';

type LetterStage = 'hidden' | 'revealed' | 'closing';

const HIDDEN_OBJECTS = [
  { id: 'fire-flower', icon: Flame, label: 'Fire Flower', color: 'text-orange-400' },
  { id: 'water-droplet', icon: Droplets, label: 'Water Drop', color: 'text-blue-400' },
  { id: 'heart-crystal', icon: Heart, label: 'Heart Crystal', color: 'text-pink-400' },
  { id: 'star', icon: Star, label: 'Star', color: 'text-yellow-400' },
];

// Celebration particle component
const CelebrationParticle = ({ delay, type }: { delay: number; type: 'firework' | 'sparkle' | 'heart' }) => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 60 + 20;
  const size = type === 'firework' ? 8 + Math.random() * 6 : 6 + Math.random() * 4;
  const duration = 1.5 + Math.random() * 1;
  
  const colors = type === 'heart' 
    ? ['#ff6b9d', '#ff8fab', '#ffc3d7']
    : ['#ff6b35', '#4ecdc4', '#ffe66d', '#ff6b9d', '#a855f7', '#3b82f6'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${randomX}%`,
        top: `${randomY}%`,
        width: size,
        height: size,
        backgroundColor: type === 'sparkle' ? color : 'transparent',
        borderRadius: type === 'sparkle' ? '50%' : 0,
        animation: `celebrationBurst ${duration}s ease-out ${delay}s forwards`,
        opacity: 0,
        boxShadow: type === 'sparkle' ? `0 0 ${size * 2}px ${color}` : 'none',
      }}
    >
      {type === 'firework' && (
        <div className="relative w-full h-full">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2"
              style={{
                width: 3,
                height: 3,
                backgroundColor: color,
                borderRadius: '50%',
                boxShadow: `0 0 8px ${color}`,
                transform: `rotate(${i * 45}deg) translateY(-${size * 2}px)`,
                animation: `fireworkExpand ${duration}s ease-out ${delay}s forwards`,
              }}
            />
          ))}
        </div>
      )}
      {type === 'heart' && (
        <Heart className="w-full h-full fill-current" style={{ color }} />
      )}
    </div>
  );
};

const Garden = () => {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [letterStage, setLetterStage] = useState<LetterStage>('hidden');
  const [showContinueButton, setShowContinueButton] = useState(false);
  const [letterOpenedAt, setLetterOpenedAt] = useState<number | null>(null);
  const [foundObjects, setFoundObjects] = useState<string[]>([]);
  const [showFoundNotification, setShowFoundNotification] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationComplete, setCelebrationComplete] = useState(false);
  const [hintMode, setHintMode] = useState(false);
  const [lastFoundTime, setLastFoundTime] = useState<number>(Date.now());

  const allObjectsFound = foundObjects.length === HIDDEN_OBJECTS.length;

  const handleBack = () => {
    playSound('click');
    navigate('/bakery');
  };

  const handleLetterReveal = () => {
    setLetterStage('revealed');
    setLetterOpenedAt(Date.now());
  };

  const handleCloseEnvelope = () => {
    setLetterStage('closing');
    setTimeout(() => {
      setLetterStage('hidden');
    }, 400);
  };

  const handleObjectFound = useCallback((id: string) => {
    if (foundObjects.includes(id)) return;
    
    const newFoundObjects = [...foundObjects, id];
    setFoundObjects(newFoundObjects);
    setShowFoundNotification(id);
    setLastFoundTime(Date.now());
    setHintMode(false); // Reset hint mode when object found
    
    // Check if this was the last object
    if (newFoundObjects.length === HIDDEN_OBJECTS.length) {
      // Trigger celebration after the found notification
      setTimeout(() => {
        setShowCelebration(true);
        // End celebration after 3.5 seconds
        setTimeout(() => {
          setShowCelebration(false);
          setCelebrationComplete(true);
        }, 3500);
      }, 800);
    }
    
    // Hide notification after 2 seconds
    setTimeout(() => {
      setShowFoundNotification(null);
    }, 2000);
  }, [foundObjects]);

  // Hint mode timer - activate after 30 seconds of no discoveries
  useEffect(() => {
    if (foundObjects.length >= HIDDEN_OBJECTS.length) return; // All found, no hints needed
    
    const checkHintMode = setInterval(() => {
      const timeSinceLastFound = Date.now() - lastFoundTime;
      if (timeSinceLastFound >= 30000 && !hintMode) {
        setHintMode(true);
      }
    }, 1000);
    
    return () => clearInterval(checkHintMode);
  }, [lastFoundTime, hintMode, foundObjects.length]);

  // Show continue button after 10 seconds from opening the letter
  useEffect(() => {
    if (letterOpenedAt && !showContinueButton) {
      const timer = setTimeout(() => {
        setShowContinueButton(true);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [letterOpenedAt, showContinueButton]);

  const foundItem = showFoundNotification 
    ? HIDDEN_OBJECTS.find(o => o.id === showFoundNotification) 
    : null;

  // Generate celebration particles
  const celebrationParticles = showCelebration ? [...Array(50)].map((_, i) => ({
    id: i,
    delay: Math.random() * 2,
    type: i < 15 ? 'firework' : i < 35 ? 'sparkle' : 'heart',
  })) : [];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="fixed top-4 left-4 z-50 p-3 rounded-full glass-dark hover:bg-white/10 transition-all duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 text-foreground/80 group-hover:text-foreground transition-colors" />
      </button>

      {/* Progress Tracker */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-40">
        <div className="backdrop-blur-xl bg-black/40 rounded-full px-4 py-2 border border-white/10 shadow-lg">
          <div className="flex items-center gap-3">
            {HIDDEN_OBJECTS.map((obj) => {
              const Icon = obj.icon;
              const isFound = foundObjects.includes(obj.id);
              return (
                <div 
                  key={obj.id}
                  className={`relative transition-all duration-300 ${isFound ? 'scale-110' : 'opacity-40'}`}
                  title={obj.label}
                >
                  <Icon className={`w-5 h-5 ${isFound ? obj.color : 'text-white/50'}`} />
                  {isFound && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full" />
                  )}
                </div>
              );
            })}
            <span className="text-xs text-white/60 ml-2">
              {foundObjects.length}/{HIDDEN_OBJECTS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Found Notification */}
      {foundItem && (
        <div 
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-fade-in"
          style={{ animation: 'bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)' }}
        >
          <div className="backdrop-blur-xl bg-black/60 rounded-2xl px-6 py-3 border border-white/20 shadow-xl flex items-center gap-3">
            <foundItem.icon className={`w-6 h-6 ${foundItem.color}`} />
            <span className="text-white font-medium">Found {foundItem.label}!</span>
            <Sparkles className="w-5 h-5 text-yellow-400" />
          </div>
        </div>
      )}

      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          <style>{`
            @keyframes celebrationBurst {
              0% { 
                opacity: 0;
                transform: scale(0) translateY(0);
              }
              20% { 
                opacity: 1;
                transform: scale(1.2) translateY(-20px);
              }
              100% { 
                opacity: 0;
                transform: scale(0.5) translateY(-100px);
              }
            }
            @keyframes fireworkExpand {
              0% { 
                opacity: 0;
                transform: rotate(var(--rotation)) translateY(0);
              }
              30% { 
                opacity: 1;
              }
              100% { 
                opacity: 0;
                transform: rotate(var(--rotation)) translateY(-40px);
              }
            }
            @keyframes celebrationText {
              0% { 
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
              }
              50% { 
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.1);
              }
              70% {
                transform: translate(-50%, -50%) scale(1);
              }
              100% { 
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
              }
            }
            @keyframes celebrationGlow {
              0%, 100% { opacity: 0.3; }
              50% { opacity: 0.6; }
            }
          `}</style>
          
          {/* Radial glow background */}
          <div 
            className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-pink-500/10 to-transparent"
            style={{ animation: 'celebrationGlow 1s ease-in-out infinite' }}
          />
          
          {/* Particles */}
          {celebrationParticles.map(p => (
            <CelebrationParticle key={p.id} delay={p.delay} type={p.type as 'firework' | 'sparkle' | 'heart'} />
          ))}
          
          {/* Celebration text */}
          <div 
            className="absolute top-1/2 left-1/2 z-10"
            style={{ animation: 'celebrationText 0.8s ease-out forwards' }}
          >
            <div className="backdrop-blur-xl bg-black/60 rounded-3xl px-8 py-6 border border-white/30 shadow-2xl text-center">
              <div className="flex justify-center mb-3">
                <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">All Treasures Found!</h2>
              <p className="text-white/80 text-sm">The secret bush now awaits your touch...</p>
              <div className="flex justify-center gap-3 mt-4">
                {HIDDEN_OBJECTS.map((obj) => {
                  const Icon = obj.icon;
                  return <Icon key={obj.id} className={`w-5 h-5 ${obj.color}`} />;
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* 3D Garden Scene */}
      <section className="relative h-screen">
        <Garden3D 
          onLetterClick={handleLetterReveal}
          foundObjects={foundObjects}
          onObjectFound={handleObjectFound}
          allObjectsFound={allObjectsFound && celebrationComplete}
          hintMode={hintMode}
        />

        {/* Instruction overlay */}
        {letterStage === 'hidden' && !showContinueButton && (
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2 text-center z-10 pointer-events-none">
            <div className="backdrop-blur-sm bg-black/30 rounded-2xl px-6 py-3 border border-white/10">
              {!allObjectsFound ? (
                <p className="text-white/90 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                  Find {HIDDEN_OBJECTS.length - foundObjects.length} hidden treasure{foundObjects.length < 3 ? 's' : ''} in the garden
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                </p>
              ) : (
                <p className="text-white/90 text-sm animate-pulse">
                  ✨ Click the glowing bush to discover a secret ✨
                </p>
              )}
            </div>
          </div>
        )}

        {/* Continue button - only show after 10 seconds from letter opened */}
        {showContinueButton && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in">
            <button
              onClick={() => navigate('/finale')}
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-fire-primary to-water-primary text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--fire-glow)/0.5)] active:scale-95"
            >
              <span className="text-lg">Continue</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        )}
      </section>
      
      {/* Inline Letter Card - smooth open/close animations */}
      {(letterStage === 'revealed' || letterStage === 'closing') && (
        <div 
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-400 ${
            letterStage === 'closing' ? 'bg-background/0 backdrop-blur-none' : 'bg-background/70 backdrop-blur-sm'
          }`}
          onClick={handleCloseEnvelope}
        >
          <style>{`
            @keyframes letterOpen {
              0% { 
                transform: translateY(40px) scale(0.8) rotateX(15deg);
                opacity: 0;
                filter: blur(4px);
              }
              60% {
                transform: translateY(-5px) scale(1.02) rotateX(-2deg);
                opacity: 1;
                filter: blur(0px);
              }
              100% { 
                transform: translateY(0) scale(1) rotateX(0deg);
                opacity: 1;
                filter: blur(0px);
              }
            }
            @keyframes letterClose {
              0% { 
                transform: translateY(0) scale(1) rotateX(0deg);
                opacity: 1;
                filter: blur(0px);
              }
              40% {
                transform: translateY(-10px) scale(0.98) rotateX(-5deg);
                opacity: 0.9;
              }
              100% { 
                transform: translateY(30px) scale(0.7) rotateX(20deg);
                opacity: 0;
                filter: blur(6px);
              }
            }
            @keyframes bounceIn {
              0% { transform: translateX(-50%) scale(0); opacity: 0; }
              50% { transform: translateX(-50%) scale(1.1); }
              100% { transform: translateX(-50%) scale(1); opacity: 1; }
            }
          `}</style>
          <div 
            className="relative w-[90vw] max-w-md max-h-[75vh] overflow-hidden"
            onClick={e => e.stopPropagation()}
            style={{ 
              animation: letterStage === 'closing' 
                ? 'letterClose 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards'
                : 'letterOpen 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
          >
            {/* Close button */}
            <button
              onClick={handleCloseEnvelope}
              className="absolute top-2 right-2 z-20 p-2 rounded-full bg-background/50 hover:bg-background/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            
            {/* Scrollable letter card */}
            <div 
              className="parchment rounded-lg p-6 shadow-xl overflow-y-auto max-h-[75vh]"
            >
              <div className="relative z-10">
                <p className="font-script text-xl sm:text-2xl leading-relaxed mb-4">
                  Dear Mangai,
                </p>
                <p className="leading-relaxed mb-3 text-sm sm:text-base">
                  Like Ember and Wade, we were never supposed to work. Fire and water, 
                  opposites in every way. But somehow, against all odds, we found our way to each other.
                </p>
                <p className="leading-relaxed mb-3 text-sm sm:text-base">
                  You taught me that love doesn't follow rules. It doesn't care about 
                  what's "supposed" to happen. It just... happens. Beautifully. Unexpectedly. Perfectly.
                </p>
                <p className="leading-relaxed mb-4 text-sm sm:text-base">
                  Every moment with you feels like that scene where they touch for the first time – 
                  electric, impossible, and absolutely magical.
                </p>
                <p className="font-script text-xl text-right">
                  Forever your Wade,
                  <br />
                  <span className="flex items-center justify-end gap-2 mt-2">
                    With love <Heart className="w-4 h-4 text-fire-deep fill-fire-deep inline" />
                  </span>
                </p>
              </div>
            </div>
            
            {/* Character images */}
            <div className="flex justify-center gap-6 mt-4">
              <div className="relative">
                <div className="absolute -inset-2 bg-fire-primary/10 rounded-full blur-md" />
                <img 
                  src={emberImage} 
                  alt="Ember" 
                  className="relative w-12 h-12 sm:w-14 sm:h-14 object-contain opacity-80"
                />
              </div>
              <div className="relative">
                <div className="absolute -inset-2 bg-water-primary/10 rounded-full blur-md" />
                <img 
                  src={wadeImage} 
                  alt="Wade" 
                  className="relative w-12 h-12 sm:w-14 sm:h-14 object-contain opacity-80"
                />
              </div>
            </div>
            
            <p className="text-center text-muted-foreground mt-3 text-xs">Tap outside to close</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Garden;