import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import CinematicParticles from '@/components/CinematicParticles';
import FireWaterCake from '@/components/FireWaterCake';
import { Sparkles, ArrowRight, ChefHat, Heart, ArrowLeft } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useGlobalAudio } from '@/contexts/AudioContext';

interface Scene {
  id: number;
  text: string;
  type: 'ember' | 'wade' | 'both' | 'special';
}

const Bakery = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { pauseBackgroundMusic, resumeBackgroundMusic } = useGlobalAudio();
  const [currentScene, setCurrentScene] = useState(0);
  const [stage, setStage] = useState<'story' | 'choice' | 'cake' | 'wish' | 'blow' | 'finalScenes' | 'video'>('story');
  const [chosenPath, setChosenPath] = useState<'candles' | 'heartsticks' | null>(null);
  const [hasBlown, setHasBlown] = useState(false);
  const [wish, setWish] = useState('');
  const [blowCount, setBlowCount] = useState(0);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [showCloudTransition, setShowCloudTransition] = useState(false);
  const [isSavingWish, setIsSavingWish] = useState(false);
  const [dbScenes, setDbScenes] = useState<Array<{scene_number: number; image_url: string | null; text: string; type: string}>>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [imagesPreloaded, setImagesPreloaded] = useState(false);
  const [isFirstSceneLoading, setIsFirstSceneLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Fetch scenes from database
  useEffect(() => {
    const fetchScenes = async () => {
      const { data, error } = await supabase
        .from('bakery_scenes')
        .select('scene_number, image_url, text, type')
        .order('scene_number', { ascending: true });
      
      if (!error && data) {
        setDbScenes(data);
      }
    };
    fetchScenes();
  }, []);

  // Preload all images for smoother transitions - prioritize first scene
  useEffect(() => {
    if (dbScenes.length === 0 || imagesPreloaded) return;
    
    // First, load the first scene image with high priority
    const firstSceneImage = dbScenes.find(s => s.scene_number === 1)?.image_url;
    if (firstSceneImage) {
      const img = new Image();
      img.onload = () => setIsFirstSceneLoading(false);
      img.onerror = () => setIsFirstSceneLoading(false);
      img.src = firstSceneImage;
    } else {
      setIsFirstSceneLoading(false);
    }
    
    // Then load the rest
    const imagePromises = dbScenes
      .filter(scene => scene.image_url)
      .map(scene => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = scene.image_url!;
        });
      });
    
    Promise.all(imagePromises).then(() => {
      setImagesPreloaded(true);
    });
  }, [dbScenes, imagesPreloaded]);

  // Pause music when video plays
  useEffect(() => {
    if (stage === 'video') {
      pauseBackgroundMusic();
    }
  }, [stage, pauseBackgroundMusic]);

  // Handle video end to resume music
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleVideoEnd = () => {
      resumeBackgroundMusic();
    };

    video.addEventListener('ended', handleVideoEnd);
    return () => video.removeEventListener('ended', handleVideoEnd);
  }, [resumeBackgroundMusic, stage]);

  // Helper to get image URL for a scene
  const getSceneImageUrl = (sceneNumber: number): string | null => {
    const scene = dbScenes.find(s => s.scene_number === sceneNumber);
    return scene?.image_url || null;
  };

  const scenes: Scene[] = [
    { id: 1, text: "Wade arrives at Fire Place with a special mission...", type: 'wade' },
    { id: 2, text: '"I need the most magical cake for the most wonderful person!"', type: 'wade' },
    { id: 3, text: '"Ah, a celebration of love! Leave it to me!" says Blaze with a fiery smile.', type: 'ember' },
    { id: 4, text: "Fire and water merge, creating the most beautiful frosting ever seen...", type: 'ember' },
    { id: 5, text: "Blaze explains about the magical decorators from inside the magical box...", type: 'wade' },
    { id: 6, text: "Wade took the magical box and left the cake in the fireplace itself ...", type: 'both' },
    { id: 7, text: "Wade realizes that he forgot about the cake and rushed back to the fireplace...", type: "ember" },
    { id: 8, text: "Wade reaches to the home and started decorating home...", type: 'wade' },
    { id: 9, text: "Ember enters the room and shocked Wade!!!...", type: 'both' },
    { id: 10, text: "Almost ready! But first, the final touch...", type: "ember" },
    { id: 11, text: "Ember opens the magical box and finds what inside...", type: 'both' },
    { id: 12, text: "Now comes the moment of choice... How should we decorate this masterpiece?", type: 'special' },
    { id: 13, text: "A beautiful creation of fire and water love...", type: 'both' },
    { id: 14, text: "Wade and Ember celebrating together the special moment...", type: 'special' },
    { id: 15, text: "And so, another beautiful memory is created in the flames of love...", type: 'special' },
  ];

  const handleBlowCandles = () => {
    setHasBlown(true);
    setBlowCount(prev => prev + 1);
    if (blowCount >= 2) {
      setCandlesBlown(true);
      // Go directly to final scenes without fireworks
      setTimeout(() => {
        setStage('finalScenes');
        setCurrentScene(12);
      }, 1000);
    }
  };

  const handlePathChoice = (path: 'candles' | 'heartsticks') => {
    setChosenPath(path);
    setStage('cake');
  };

  const handleMakeWish = async () => {
    if (!chosenPath) return;
    
    const sanitizedWish = wish
      .trim()
      .slice(0, 500)
      .replace(/[<>]/g, '');
    
    // Validate that wish is not empty
    if (!sanitizedWish) {
      toast({
        title: "Make a wish first! ✨",
        description: "Please type your wish before continuing.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSavingWish(true);
    try {
      const { error } = await supabase
        .from('wishes')
        .insert({
          wish_text: sanitizedWish,
          chosen_path: chosenPath,
        });
      
      if (error) {
        toast({
          title: "Oops!",
          description: "Your wish couldn't be saved, but don't worry - it's still in your heart!",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Wish saved! ✨",
          description: "Your wish has been sent to the stars...",
        });
      }
    } catch {
      toast({
        title: "Oops!",
        description: "Your wish couldn't be saved, but don't worry - it's still in your heart!",
        variant: "destructive",
      });
    } finally {
      setIsSavingWish(false);
      setStage('blow');
    }
  };

  const handleNextScene = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setSlideDirection('left');
    setTimeout(() => {
      setCurrentScene(prev => prev + 1);
      setSlideDirection(null);
      setIsTransitioning(false);
    }, 200);
  };

  const handlePrevScene = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setSlideDirection('right');
    setTimeout(() => {
      setCurrentScene(prev => Math.max(0, prev - 1));
      setSlideDirection(null);
      setIsTransitioning(false);
    }, 200);
  };

  const handleBack = () => {
    navigate('/games');
  };

  const handleContinueToGarden = () => {
    resumeBackgroundMusic();
    setShowCloudTransition(true);
    setTimeout(() => {
      navigate('/garden');
    }, 1200);
  };

  const getSceneBackground = (type: Scene['type']) => {
    switch (type) {
      case 'ember': return 'from-fire-primary/20 to-fire-deep/10';
      case 'wade': return 'from-water-primary/20 to-water-deep/10';
      case 'both': return 'from-fire-primary/10 via-accent/10 to-water-primary/10';
      case 'special': return 'from-accent/20 to-transparent';
    }
  };

  // Cloud Flashback Transition
  const CloudTransition = () => (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      <style>{`
        @keyframes cloud-drift {
          0% { transform: translateX(-100%) scale(1.5); opacity: 0; }
          30% { opacity: 0.8; }
          70% { opacity: 0.9; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes cloud-blur {
          0% { backdrop-filter: blur(0px); background: transparent; }
          100% { backdrop-filter: blur(20px); background: rgba(255,255,255,0.9); }
        }
        @keyframes memory-flash {
          0%, 50% { opacity: 0; }
          70% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
      
      <div 
        className="absolute inset-0"
        style={{ animation: 'cloud-blur 1.8s ease-in-out forwards' }}
      />
      
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/80"
          style={{
            width: 200 + Math.random() * 300,
            height: 100 + Math.random() * 150,
            top: `${Math.random() * 100}%`,
            left: '-30%',
            filter: 'blur(40px)',
            animation: `cloud-drift ${1.5 + i * 0.1}s ease-out forwards`,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
      
      <div 
        className="absolute inset-0 bg-white"
        style={{ animation: 'memory-flash 1.8s ease-out forwards' }}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-gradient text-foreground overflow-x-hidden">
      <CinematicParticles />
      {showCloudTransition && <CloudTransition />}
      
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="fixed top-4 left-4 z-50 p-3 rounded-full glass-dark hover:bg-white/10 transition-all duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 text-foreground/80 group-hover:text-foreground transition-colors" />
      </button>
      
      <style>{`
        @keyframes slide-out-left {
          0% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(-100%); opacity: 0; }
        }
        @keyframes slide-out-right {
          0% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        @keyframes slide-in-left {
          0% { transform: translateX(100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        @keyframes slide-in-right {
          0% { transform: translateX(-100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        .slide-out-left { animation: slide-out-left 0.3s cubic-bezier(0.4,0,0.2,1) forwards; }
        .slide-out-right { animation: slide-out-right 0.3s cubic-bezier(0.4,0,0.2,1) forwards; }
        .slide-in-left { animation: slide-in-left 0.3s cubic-bezier(0.4,0,0.2,1) forwards; }
        .slide-in-right { animation: slide-in-right 0.3s cubic-bezier(0.4,0,0.2,1) forwards; }
        
        @keyframes heart-sketch-float {
          0% { transform: translateY(0) rotate(0deg) scale(0); opacity: 0; }
          20% { opacity: 1; transform: scale(1); }
          100% { transform: translateY(-40px) rotate(20deg) scale(0.5); opacity: 0; }
        }
        
        @keyframes fusion-gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      
      <section className="relative min-h-screen py-8 sm:py-12 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-fire-deep/5 to-background" />
        
        <div className="relative z-10 container mx-auto px-4 max-w-4xl">
          {/* Bakery Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-3 mb-3">
              <ChefHat className="w-6 h-6 sm:w-8 sm:h-8 text-fire-glow" />
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-script text-gradient-fire mb-2">Fire Place</h2>
            <p className="text-muted-foreground text-xs sm:text-sm">A special treat awaits...</p>
          </div>

          {/* Loading State for First Scene - Enhanced Skeleton */}
          {stage === 'story' && isFirstSceneLoading && (
            <div className="space-y-6 animate-fade-in">
              <div className="relative p-6 sm:p-8 rounded-3xl glass-dark overflow-hidden min-h-[300px] sm:min-h-[400px]">
                {/* Shimmer overlay */}
                <div className="absolute inset-0 overflow-hidden">
                  <div 
                    className="absolute inset-0 -translate-x-full"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
                      animation: 'shimmer 1.5s infinite',
                    }}
                  />
                </div>
                
                <div className="relative z-10 space-y-6 w-full">
                  {/* Skeleton image */}
                  <div className="relative h-[200px] sm:h-[280px] md:h-[320px] rounded-2xl overflow-hidden mx-auto max-w-md">
                    <div className="absolute inset-0 bg-gradient-to-br from-fire-primary/15 via-accent/10 to-water-primary/15 rounded-2xl" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                        <ChefHat className="w-8 h-8 text-white/20 animate-pulse" />
                      </div>
                    </div>
                    {/* Skeleton shimmer */}
                    <div 
                      className="absolute inset-0 -translate-x-full"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
                        animation: 'shimmer 1.5s infinite 0.2s',
                      }}
                    />
                  </div>
                  
                  {/* Skeleton text lines */}
                  <div className="space-y-3 max-w-lg mx-auto">
                    <div className="h-4 bg-white/10 rounded-full w-4/5 mx-auto" />
                    <div className="h-4 bg-white/8 rounded-full w-3/5 mx-auto" />
                  </div>
                </div>
                
                <p className="text-center text-muted-foreground mt-6 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    Preparing your magical journey...
                  </span>
                </p>
              </div>
              
              {/* Skeleton navigation */}
              <div className="flex items-center justify-between gap-4">
                <div className="h-10 w-24 rounded-full bg-white/5" />
                <div className="h-10 w-28 rounded-full bg-gradient-to-r from-fire-primary/20 to-water-primary/20" />
              </div>
            </div>
          )}
          
          <style>{`
            @keyframes shimmer {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(200%); }
            }
          `}</style>

          {/* Story Stage - Comic Scenes 1-12 */}
          {stage === 'story' && !isFirstSceneLoading && (
            <div className="space-y-6 animate-fade-in-up">
              <div 
                className={`relative p-6 sm:p-8 rounded-3xl glass-dark overflow-hidden min-h-[300px] sm:min-h-[400px] flex flex-col items-center justify-center transition-all duration-300
                  ${slideDirection === 'left' ? 'slide-out-left' : slideDirection === 'right' ? 'slide-out-right' : ''}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${getSceneBackground(scenes[currentScene].type)}`} />
                
                <div className="relative z-10 text-center w-full">
                  {/* Scene illustration - shows database images if available */}
                  <div className="mb-6 overflow-hidden">
                    <div 
                      className={`w-full max-w-md h-[200px] sm:h-[280px] md:h-[320px] rounded-2xl mx-auto flex items-center justify-center overflow-hidden
                        transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] transform hover:scale-[1.02]
                        hover:shadow-[0_0_40px_hsl(var(--accent)/0.3)]
                        ${scenes[currentScene].type === 'ember' ? 'bg-gradient-to-br from-fire-primary/30 to-fire-deep/20 border-2 border-fire-primary/40 hover:border-fire-glow/60' :
                          scenes[currentScene].type === 'wade' ? 'bg-gradient-to-br from-water-primary/30 to-water-deep/20 border-2 border-water-primary/40 hover:border-water-glow/60' :
                          scenes[currentScene].type === 'both' ? 'bg-gradient-to-br from-fire-primary/20 via-accent/20 to-water-primary/20 border-2 border-accent/40 hover:border-accent/60' :
                          'bg-gradient-to-br from-accent/30 to-city-purple/20 border-2 border-accent/40 hover:border-accent/60'}`}
                    >
                      {getSceneImageUrl(currentScene + 1) ? (
                        <img 
                          src={getSceneImageUrl(currentScene + 1)!} 
                          alt={`Scene ${currentScene + 1}`}
                          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                          style={{ willChange: 'transform' }}
                          loading="eager"
                        />
                      ) : (
                        <span className="text-6xl sm:text-7xl md:text-8xl transition-transform duration-300 hover:scale-110">
                          {scenes[currentScene].type === 'ember' ? '🔥' : 
                           scenes[currentScene].type === 'wade' ? '💧' : 
                           scenes[currentScene].type === 'both' ? '✨' : '🎂'}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-base sm:text-xl text-foreground/90 max-w-lg mx-auto leading-relaxed">
                    {scenes[currentScene].text}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={handlePrevScene}
                  disabled={currentScene === 0}
                  className="px-4 sm:px-6 py-2 sm:py-3 rounded-full glass-dark hover:bg-white/10 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed text-sm sm:text-base hover:scale-105"
                >
                  ← Previous
                </button>

                {currentScene < 11 ? (
                  <button
                    onClick={handleNextScene}
                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-full glass-fire text-fire-glow hover:bg-fire-primary/20 transition-all duration-300 text-sm sm:text-base hover:scale-105"
                  >
                    Next Scene →
                  </button>
                ) : (
                  <button
                    onClick={() => setStage('choice')}
                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-fire-primary to-water-primary text-white hover:opacity-90 transition-all duration-300 text-sm sm:text-base hover:scale-105"
                  >
                    Choose Your Path ✨
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Choice Stage */}
          {stage === 'choice' && (
            <div className="space-y-8 animate-fade-in-up">
              <p className="text-xl sm:text-2xl text-center font-script text-gradient-combined mb-8">
                How shall we decorate this masterpiece?
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {/* Candles Option */}
                <button
                  onClick={() => handlePathChoice('candles')}
                  className="group relative p-6 sm:p-8 rounded-3xl glass-fire transition-all duration-500 text-center overflow-hidden hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--fire-primary)/0.4)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-fire-primary/0 to-fire-deep/0 group-hover:from-fire-primary/20 group-hover:to-fire-deep/30 transition-all duration-500" />
                  <div className="relative z-10">
                    <div className="text-5xl sm:text-6xl mb-4 group-hover:animate-flame-dance">🕯️</div>
                    <h3 className="text-xl sm:text-2xl font-script text-fire-glow mb-2">Candles</h3>
                    <p className="text-sm text-muted-foreground">Traditional birthday candles with flickering flames</p>
                  </div>
                </button>

                {/* Heart Sticks Option */}
                <button
                  onClick={() => handlePathChoice('heartsticks')}
                  className="group relative p-6 sm:p-8 rounded-3xl glass-water transition-all duration-500 text-center overflow-hidden hover:scale-[1.08] hover:rotate-1"
                  style={{
                    background: 'linear-gradient(135deg, hsl(var(--water-primary)/0.15), hsl(var(--fire-primary)/0.15))',
                  }}
                >
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: 'linear-gradient(45deg, hsl(var(--fire-primary)), hsl(var(--accent)), hsl(var(--water-primary)), hsl(var(--accent)), hsl(var(--fire-primary)))',
                      backgroundSize: '300% 300%',
                      animation: 'fusion-gradient 2s ease infinite',
                    }}
                  />
                  <div className="absolute inset-[2px] rounded-3xl bg-card/90 group-hover:bg-card/80 transition-colors" />
                  
                  {[...Array(8)].map((_, i) => (
                    <Heart
                      key={i}
                      className="absolute w-4 h-4 text-accent opacity-0 group-hover:opacity-100"
                      style={{
                        left: `${10 + i * 12}%`,
                        bottom: '20%',
                        animation: 'heart-sketch-float 1.5s ease-out infinite',
                        animationDelay: `${i * 0.15}s`,
                      }}
                    />
                  ))}
                  
                  <div className="relative z-10">
                    <div className="text-5xl sm:text-6xl mb-4 group-hover:animate-heartbeat">💕</div>
                    <h3 className="text-xl sm:text-2xl font-script text-gradient-combined mb-2">Heart Sticks</h3>
                    <p className="text-sm text-muted-foreground">Romantic sparkler sticks with hearts</p>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                </button>
              </div>
            </div>
          )}

          {/* See the Cake Stage */}
          {stage === 'cake' && chosenPath && (
            <div className="space-y-8 animate-fade-in-up">
              <FireWaterCake chosenPath={chosenPath} />
              
              <p className="text-lg sm:text-xl text-foreground/80 text-center mt-8">
                Your beautiful {chosenPath === 'candles' ? 'candle-lit' : 'heart-stick decorated'} cake is ready!
              </p>
              
              <div className="text-center">
                <button 
                  onClick={() => setStage('wish')} 
                  className="px-6 sm:px-8 py-3 rounded-full glass-fire text-fire-glow hover:bg-fire-primary/20 transition-all duration-300 hover:scale-105"
                >
                  Make a Wish ✨
                </button>
              </div>
            </div>
          )}

          {/* Wish Stage */}
          {stage === 'wish' && (
            <div className="space-y-6 sm:space-y-8 animate-fade-in-up max-w-md mx-auto">
              <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-fire-glow mx-auto animate-sparkle" />
              <p className="text-lg sm:text-xl text-center">Close your eyes and make a wish...</p>
              <div className="relative">
                <input
                  type="text"
                  value={wish}
                  onChange={(e) => setWish(e.target.value.slice(0, 500))}
                  maxLength={500}
                  placeholder="Type your wish (keep it secret!)"
                  className="w-full px-4 sm:px-6 py-3 rounded-full bg-muted/50 border border-fire-primary/30 text-center text-sm sm:text-base focus:outline-none focus:border-fire-primary transition-colors"
                />
                <span className="absolute right-4 bottom-[-20px] text-xs text-muted-foreground">
                  {wish.length}/500
                </span>
              </div>
              <div className="text-center pt-2">
                <button 
                  onClick={handleMakeWish}
                  disabled={isSavingWish}
                  className="px-6 sm:px-8 py-3 rounded-full glass-fire text-fire-glow hover:bg-fire-primary/20 transition-all duration-300 hover:scale-105 disabled:opacity-50"
                >
                  {isSavingWish ? 'Sending wish...' : 'I Made My Wish ✨'}
                </button>
              </div>
            </div>
          )}

          {/* Blow Candles Stage */}
          {stage === 'blow' && !candlesBlown && chosenPath && (
            <div className="space-y-8 animate-fade-in-up">
              <FireWaterCake chosenPath={chosenPath} isBlowing={true} candlesBlown={candlesBlown} />
              
              <p className="text-lg sm:text-xl text-center mt-8">Now blow out the candles!</p>
              <p className="text-sm text-muted-foreground text-center">Tap {3 - blowCount} more times!</p>
              <div className="text-center">
                <button 
                  onClick={handleBlowCandles} 
                  className="px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-water-deep via-water-primary to-fire-glow text-white font-medium text-lg sm:text-xl transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  🌬️ Blow!
                </button>
              </div>
            </div>
          )}

          {/* Final Scenes - 13, 14 & 15 */}
          {stage === 'finalScenes' && (
            <div className="space-y-6 animate-fade-in-up">
              <div className={`relative p-6 sm:p-8 rounded-3xl glass-dark overflow-hidden min-h-[300px] sm:min-h-[400px] flex flex-col items-center justify-center`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${getSceneBackground(scenes[currentScene].type)}`} />
                
                <div className="relative z-10 text-center w-full">
                  <div className="mb-6 overflow-hidden">
                    <div className="w-full max-w-md h-auto min-h-[200px] sm:min-h-[280px] md:min-h-[320px] rounded-2xl bg-gradient-to-br from-accent/30 to-city-purple/20 border-2 border-accent/40 mx-auto flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_hsl(var(--accent)/0.3)] hover:border-accent/60">
                      {getSceneImageUrl(currentScene + 1) ? (
                        <img 
                          src={getSceneImageUrl(currentScene + 1)!} 
                          alt={`Scene ${currentScene + 1}`}
                          className="w-full h-auto object-contain transition-transform duration-300 hover:scale-105"
                          style={{ willChange: 'transform' }}
                        />
                      ) : (
                        <span className="text-6xl sm:text-7xl md:text-8xl transition-transform duration-300 hover:scale-110">✨</span>
                      )}
                    </div>
                  </div>

                  <p className="text-base sm:text-xl text-foreground/90 max-w-lg mx-auto leading-relaxed">
                    {scenes[currentScene].text}
                  </p>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                {currentScene === 12 && (
                  <button
                    onClick={() => setCurrentScene(13)}
                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-full glass-fire text-fire-glow hover:bg-fire-primary/20 transition-all duration-300 text-sm sm:text-base hover:scale-105"
                  >
                    Next Scene →
                  </button>
                )}
                {currentScene === 13 && (
                  <button
                    onClick={() => setCurrentScene(14)}
                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-full glass-fire text-fire-glow hover:bg-fire-primary/20 transition-all duration-300 text-sm sm:text-base hover:scale-105"
                  >
                    Next Scene →
                  </button>
                )}
                {currentScene === 14 && (
                  <button
                    onClick={() => setStage('video')}
                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-fire-primary to-water-primary text-white hover:opacity-90 transition-all duration-300 text-sm sm:text-base hover:scale-105"
                  >
                    Watch the Magic ✨
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Video Stage */}
          {stage === 'video' && (
            <div className="space-y-8 animate-fade-in-up">
              <div className="relative aspect-video max-w-2xl mx-auto rounded-3xl overflow-hidden glass-dark">
                <video 
                  ref={videoRef}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  playsInline
                >
                  <source 
                    src="https://xgopuplvowbzfyyqvoxb.supabase.co/storage/v1/object/public/media//1.mp4" 
                    type="video/mp4" 
                  />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              {/* Celebratory text below video */}
              <p className="text-center text-xl sm:text-2xl md:text-3xl font-script text-gradient-combined animate-fade-in">
                Today, Everyday, wishing only the best for you 💕
              </p>
              
              <div className="text-center">
                <button
                  onClick={handleContinueToGarden}
                  className="group flex items-center gap-3 mx-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full glass-water hover:bg-water-primary/20 transition-all duration-300 hover:scale-105"
                >
                  <span className="text-base sm:text-lg font-script text-gradient-water">Continue to the Garden</span>
                  <ArrowRight className="w-5 h-5 text-water-glow group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Bakery;
