import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CinematicParticles from '@/components/CinematicParticles';
import ElementCitySilhouette from '@/components/ElementCitySilhouette';
import emberImage from '@/assets/ember.png';
import wadeImage from '@/assets/wade.png';
import { Music, Play, Pause } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAudio } from '@/hooks/useAudio';
import { useGlobalAudio } from '@/contexts/AudioContext';

interface Song {
  id: string;
  title: string;
  artist: string | null;
  audio_url: string | null;
  order_index: number;
}

const Home = () => {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const { 
    audioElement, 
    setAudioElement, 
    isPlaying, 
    setIsPlaying, 
    selectedSongId, 
    setSelectedSongId,
    setCurrentSongTitle
  } = useGlobalAudio();
  
  const [isEntering, setIsEntering] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introPhase, setIntroPhase] = useState(0);
  const [songs, setSongs] = useState<Song[]>([]);

  // Fetch songs from database
  useEffect(() => {
    const fetchSongs = async () => {
      const { data, error } = await supabase
        .from('background_songs')
        .select('*')
        .order('order_index', { ascending: true });
      
      if (!error && data) {
        setSongs(data);
      }
    };
    fetchSongs();
  }, []);

  useEffect(() => {
    // Intro animation sequence
    const phases = [
      setTimeout(() => setIntroPhase(1), 500),
      setTimeout(() => setIntroPhase(2), 1500),
      setTimeout(() => setIntroPhase(3), 3000),
      setTimeout(() => setIntroPhase(4), 4500),
      setTimeout(() => setShowIntro(false), 5500),
    ];
    return () => phases.forEach(clearTimeout);
  }, []);

  // Handle song selection
  const handleSongSelect = (song: Song) => {
    playSound('click');
    
    // If same song, toggle play/pause
    if (selectedSongId === song.id && audioElement) {
      if (isPlaying) {
        audioElement.pause();
        setIsPlaying(false);
      } else {
        audioElement.play();
        setIsPlaying(true);
      }
      return;
    }
    
    // Stop current audio
    if (audioElement) {
      audioElement.pause();
      audioElement.src = '';
    }
    
    // If song has audio URL, play it
    if (song.audio_url) {
      const audio = new Audio(song.audio_url);
      audio.loop = true;
      audio.volume = 0.3;
      audio.play().catch(console.log);
      setAudioElement(audio);
      setIsPlaying(true);
    }
    
    setSelectedSongId(song.id);
    setCurrentSongTitle(song.title);
  };

  // Audio persists across pages via global context - no cleanup needed

  const handleEnter = () => {
    playSound('click');
    setIsEntering(true);
    setTimeout(() => {
      navigate('/games');
    }, 1500);
  };

  // Split songs: first 2 for Wade, last 2 for Ember
  const wadeSongs = songs.filter(s => s.order_index <= 1);
  const emberSongs = songs.filter(s => s.order_index >= 2);

  const SongButton = ({ song }: { song: Song }) => {
    const isFireSong = song.title.toLowerCase().includes('thousand years') || 
                       song.title.toLowerCase().includes('perfect');
    const isSelected = selectedSongId === song.id;
    
    const gradientBorder = isFireSong
      ? 'from-fire-primary via-fire-glow to-fire-ember'
      : 'from-water-primary via-water-glow to-water-cyan';
    
    const iconColor = isFireSong ? 'text-fire-glow' : 'text-water-glow';
    const textColor = isFireSong ? 'text-fire-glow' : 'text-water-glow';
    const glowColor = isFireSong ? 'shadow-fire-glow/30' : 'shadow-water-glow/30';

    return (
      <button
        onClick={() => handleSongSelect(song)}
        className={`group relative p-0.5 rounded-xl transition-all duration-300 w-full ${
          isSelected 
            ? `bg-gradient-to-r ${gradientBorder} shadow-lg ${glowColor}`
            : 'bg-white/5 hover:bg-white/10'
        }`}
      >
        <div className={`relative p-2.5 sm:p-3 rounded-[10px] transition-all duration-300 ${
          isSelected ? 'bg-background/90' : 'bg-transparent'
        }`}>
          <div className="flex items-center gap-2.5">
            <div className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center transition-all duration-300 ${
              isSelected && isPlaying
                ? `bg-gradient-to-br ${isFireSong ? 'from-fire-primary/40 to-fire-deep/30' : 'from-water-primary/40 to-water-deep/30'}`
                : 'bg-white/10 group-hover:bg-white/15'
            }`}>
              {isSelected && isPlaying ? (
                <>
                  <Pause className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${iconColor}`} />
                  {/* Animated rings */}
                  <div className={`absolute inset-0 rounded-lg border ${isFireSong ? 'border-fire-glow/50' : 'border-water-glow/50'} animate-ping opacity-30`} />
                </>
              ) : (
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-foreground/70 group-hover:text-foreground transition-colors" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs sm:text-sm font-medium truncate transition-colors ${
                isSelected ? textColor : 'text-foreground/90 group-hover:text-foreground'
              }`}>
                {song.title}
              </p>
              {song.artist && (
                <p className="text-[10px] sm:text-xs text-muted-foreground truncate">
                  {song.artist}
                </p>
              )}
            </div>
          </div>
          
          {/* Enhanced playing indicator */}
          {isSelected && isPlaying && (
            <div className="absolute bottom-1.5 right-2.5 flex gap-[3px] items-end">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`w-[3px] rounded-full ${isFireSong ? 'bg-fire-glow' : 'bg-water-glow'}`}
                  style={{
                    animation: 'music-bar 0.5s ease-in-out infinite alternate',
                    animationDelay: `${i * 0.1}s`,
                    height: `${6 + i * 2}px`,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-dark-gradient text-foreground overflow-hidden relative">
      {/* Intro Animation Overlay */}
      {showIntro && (
        <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-1000 ${introPhase >= 4 ? 'opacity-0' : 'opacity-100'}`}>
          <div className="relative flex flex-col items-center justify-center gap-6">
            <div className={`absolute inset-0 bg-gradient-radial from-accent/30 via-transparent to-transparent blur-3xl scale-[3] transition-opacity duration-1000 ${introPhase >= 1 ? 'opacity-100' : 'opacity-0'}`} />
            
            <div className={`relative transition-all duration-1000 ${introPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-script text-center">
                <span className="text-gradient-fire">Wade</span>
                <span className="text-foreground/60 mx-4">&</span>
                <span className="text-gradient-water">Ember</span>
              </h1>
            </div>
            
            <div className={`relative transition-all duration-1000 delay-300 ${introPhase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <p className="text-2xl sm:text-3xl md:text-4xl font-script text-gradient-combined">
                Present...
              </p>
            </div>
            
            {introPhase >= 2 && (
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 rounded-full animate-sparkle-float"
                    style={{
                      left: `${10 + Math.random() * 80}%`,
                      top: `${10 + Math.random() * 80}%`,
                      background: i % 2 === 0 ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))',
                      animationDelay: `${i * 0.2}s`,
                      boxShadow: `0 0 10px ${i % 2 === 0 ? 'hsl(var(--fire-glow))' : 'hsl(var(--water-glow))'}`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <CinematicParticles />
      
      {/* Portal Animation Overlay */}
      {isEntering && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[200vmax] h-[200vmax] rounded-full animate-portal-fire"
              style={{
                background: 'conic-gradient(from 0deg, transparent, hsl(var(--fire-primary)), hsl(var(--fire-glow)), transparent, hsl(var(--fire-deep)), transparent)',
                animation: 'portal-spin 1.5s ease-in forwards',
              }}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="rounded-full bg-background"
              style={{
                animation: 'portal-expand 1.5s ease-in forwards',
              }}
            />
          </div>
          <div 
            className="absolute inset-0 bg-fire-glow"
            style={{
              animation: 'flash-fade 1.5s ease-in forwards',
            }}
          />
        </div>
      )}
      
      {/* Main Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-city-gradient" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
        <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-radial from-fire-primary/20 via-transparent to-transparent opacity-60" />
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-radial from-water-primary/15 via-transparent to-transparent opacity-60" />
        
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 opacity-80">
          <ElementCitySilhouette />
        </div>
        
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-16 lg:gap-24 w-full">
              {/* Ember Character with Songs Below */}
              <div className="relative cinematic-reveal flex flex-col items-center" style={{ animationDelay: '0.3s' }}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-radial from-fire-primary/60 via-fire-glow/40 to-transparent blur-3xl scale-[2] animate-glow-fire-intense" />
                  <div className="absolute inset-0 bg-gradient-radial from-fire-glow/50 via-fire-ember/30 to-transparent blur-2xl scale-150 animate-pulse-glow" style={{ animationDelay: '0.2s' }} />
                  <div className="absolute inset-0 bg-gradient-radial from-fire-deep/40 to-transparent blur-xl scale-125 animate-flame-aura" />
                  
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full bg-fire-glow animate-ember-float"
                      style={{
                        left: `${20 + i * 12}%`,
                        bottom: '10%',
                        animationDelay: `${i * 0.3}s`,
                        boxShadow: '0 0 6px hsl(var(--fire-glow))',
                      }}
                    />
                  ))}
                  
                  <img 
                    src={emberImage} 
                    alt="Ember" 
                    className="relative z-10 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-contain animate-float-slow"
                    style={{
                      filter: 'drop-shadow(0 0 30px hsl(var(--fire-primary))) drop-shadow(0 0 60px hsl(var(--fire-glow)/0.5))',
                    }}
                  />
                </div>
                <span className="text-fire-glow font-script text-lg sm:text-xl md:text-2xl mt-2 opacity-80">
                  Ember
                </span>
                
                {/* Ember's Songs */}
                {emberSongs.length > 0 && (
                  <div className="mt-4 space-y-2 w-32 sm:w-40">
                    {emberSongs.map((song) => (
                      <SongButton key={song.id} song={song} />
                    ))}
                  </div>
                )}
              </div>
              
              {/* Center Title Content */}
              <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6 py-4">
                <p className="text-muted-foreground text-sm sm:text-base md:text-lg cinematic-reveal" style={{ animationDelay: '0.1s' }}>
                  Wade has something special for you...
                </p>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-script cinematic-reveal" style={{ animationDelay: '0.4s' }}>
                  <span className="text-gradient-fire">A Journey</span>
                  <br />
                  <span className="text-gradient-water">Awaits</span>
                </h1>
                
                <p className="text-foreground/70 max-w-xs sm:max-w-sm md:max-w-md text-sm sm:text-base cinematic-reveal hidden sm:block" style={{ animationDelay: '0.6s' }}>
                  Where fire meets water, where opposites become one,
                  <br className="hidden md:block" />
                  a story unfolds just for you.
                </p>
                
                {/* Music Label */}
                {songs.length > 0 && (
                  <div className="flex items-center justify-center gap-2 mt-2 cinematic-reveal" style={{ animationDelay: '0.8s' }}>
                    <Music className="w-4 h-4 text-accent" />
                    <span className="text-xs text-muted-foreground">Choose a song to play</span>
                  </div>
                )}
              </div>
              
              {/* Wade Character with Songs Below */}
              <div className="relative cinematic-reveal flex flex-col items-center" style={{ animationDelay: '0.5s' }}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-radial from-water-primary/60 via-water-glow/40 to-transparent blur-3xl scale-[2] animate-glow-water-intense" />
                  <div className="absolute inset-0 bg-gradient-radial from-water-glow/50 via-water-cyan/30 to-transparent blur-2xl scale-150 animate-pulse-glow" style={{ animationDelay: '0.7s' }} />
                  <div className="absolute inset-0 bg-gradient-radial from-water-deep/40 to-transparent blur-xl scale-125 animate-water-aura" />
                  
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-2 rounded-full bg-water-glow animate-droplet-float"
                      style={{
                        left: `${20 + i * 12}%`,
                        top: '10%',
                        animationDelay: `${i * 0.35}s`,
                        boxShadow: '0 0 6px hsl(var(--water-glow))',
                      }}
                    />
                  ))}
                  
                  <img 
                    src={wadeImage} 
                    alt="Wade" 
                    className="relative z-10 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-contain animate-float-slow"
                    style={{ 
                      animationDelay: '0.5s',
                      filter: 'drop-shadow(0 0 30px hsl(var(--water-primary))) drop-shadow(0 0 60px hsl(var(--water-glow)/0.5))',
                    }}
                  />
                </div>
                <span className="text-water-glow font-script text-lg sm:text-xl md:text-2xl mt-2 opacity-80">
                  Wade
                </span>
                
                {/* Wade's Songs */}
                {wadeSongs.length > 0 && (
                  <div className="mt-4 space-y-2 w-32 sm:w-40">
                    {wadeSongs.map((song) => (
                      <SongButton key={song.id} song={song} />
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            {/* Enter Button */}
            <button
              onClick={handleEnter}
              disabled={isEntering}
              className="group relative mt-6 sm:mt-8 px-6 sm:px-8 py-3 sm:py-4 rounded-full overflow-hidden cinematic-reveal disabled:opacity-50"
              style={{ animationDelay: '1s' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-fire-primary via-accent to-water-primary opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0.5 rounded-full bg-background/90 group-hover:bg-background/70 transition-colors duration-300" />
              
              <span className="relative z-10 flex items-center gap-2 text-base sm:text-lg font-medium text-gradient-combined">
                {isEntering ? 'Entering...' : 'Enter Elemental City'}
              </span>
              
              <div className="absolute inset-0 rounded-full border-2 border-transparent bg-clip-padding animate-glow-pulse" />
            </button>
          </div>
        </div>
        
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background)/0.4)_70%,hsl(var(--background))_100%)]" />
      </section>
      
      <style>{`
        @keyframes portal-spin {
          0% { transform: scale(0) rotate(0deg); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: scale(1) rotate(720deg); opacity: 0; }
        }
        @keyframes portal-expand {
          0% { width: 0; height: 0; }
          100% { width: 300vmax; height: 300vmax; }
        }
        @keyframes flash-fade {
          0% { opacity: 0; }
          40% { opacity: 0; }
          60% { opacity: 0.8; }
          100% { opacity: 1; }
        }
        @keyframes glow-fire-intense {
          0%, 100% { opacity: 0.6; transform: scale(2); }
          50% { opacity: 1; transform: scale(2.2); }
        }
        @keyframes glow-water-intense {
          0%, 100% { opacity: 0.6; transform: scale(2); }
          50% { opacity: 1; transform: scale(2.2); }
        }
        @keyframes flame-aura {
          0%, 100% { opacity: 0.5; transform: scale(1.25) rotate(-2deg); }
          50% { opacity: 0.8; transform: scale(1.35) rotate(2deg); }
        }
        @keyframes water-aura {
          0%, 100% { opacity: 0.5; transform: scale(1.25); }
          50% { opacity: 0.8; transform: scale(1.35); }
        }
        @keyframes ember-float {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          50% { transform: translateY(-30px) scale(0.8); opacity: 0.8; }
          100% { transform: translateY(-60px) scale(0.5); opacity: 0; }
        }
        @keyframes droplet-float {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          50% { transform: translateY(20px) scale(0.8); opacity: 0.8; }
          100% { transform: translateY(40px) scale(0.5); opacity: 0; }
        }
        @keyframes sparkle-float {
          0% { transform: scale(0) translateY(0); opacity: 0; }
          20% { transform: scale(1) translateY(-10px); opacity: 1; }
          80% { transform: scale(0.8) translateY(-40px); opacity: 0.6; }
          100% { transform: scale(0) translateY(-60px); opacity: 0; }
        }
        .animate-glow-fire-intense { animation: glow-fire-intense 2s ease-in-out infinite; }
        .animate-glow-water-intense { animation: glow-water-intense 2s ease-in-out infinite; }
        .animate-flame-aura { animation: flame-aura 1.5s ease-in-out infinite; }
        .animate-water-aura { animation: water-aura 2s ease-in-out infinite; }
        .animate-ember-float { animation: ember-float 2s ease-out infinite; }
        .animate-droplet-float { animation: droplet-float 2.5s ease-in-out infinite; }
        .animate-sparkle-float { animation: sparkle-float 2.5s ease-out forwards; }
        @keyframes music-bar {
          0%, 100% { height: 4px; }
          50% { height: 12px; }
        }
        .animate-music-bar { animation: music-bar 0.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Home;
