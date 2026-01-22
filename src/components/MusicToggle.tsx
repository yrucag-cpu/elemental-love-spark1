import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Play, Pause, X } from 'lucide-react';
import { useGlobalAudio } from '@/contexts/AudioContext';

const formatTime = (seconds: number) => {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const MusicToggle = () => {
  const { audioElement, isPlaying, setIsPlaying, selectedSongId, currentSongTitle } = useGlobalAudio();
  const [volume, setVolume] = useState(0.3);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track audio time and duration
  useEffect(() => {
    if (!audioElement) return;
    
    const handleTimeUpdate = () => setCurrentTime(audioElement.currentTime);
    const handleLoadedMetadata = () => setDuration(audioElement.duration);
    const handleDurationChange = () => setDuration(audioElement.duration);
    
    audioElement.addEventListener('timeupdate', handleTimeUpdate);
    audioElement.addEventListener('loadedmetadata', handleLoadedMetadata);
    audioElement.addEventListener('durationchange', handleDurationChange);
    
    if (audioElement.duration) {
      setDuration(audioElement.duration);
    }
    setCurrentTime(audioElement.currentTime);
    
    return () => {
      audioElement.removeEventListener('timeupdate', handleTimeUpdate);
      audioElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audioElement.removeEventListener('durationchange', handleDurationChange);
    };
  }, [audioElement]);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  if (!selectedSongId || !audioElement) {
    return null;
  }

  const handleToggle = () => {
    if (audioElement) {
      if (isPlaying) {
        audioElement.pause();
        setIsPlaying(false);
      } else {
        audioElement.play().catch(console.log);
        setIsPlaying(true);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioElement) {
      audioElement.volume = newVolume;
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioElement || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audioElement.currentTime = percent * duration;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const displayTitle = currentSongTitle || 'Now Playing';
  const truncatedTitle = displayTitle.length > 20 ? displayTitle.slice(0, 18) + '...' : displayTitle;

  return (
    <div ref={containerRef} className="fixed top-4 right-4 z-50">
      {/* Compact Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? 'bg-transparent scale-0 opacity-0' 
            : 'backdrop-blur-xl shadow-lg border border-white/10 hover:scale-110 active:scale-95'
        }`}
        style={{
          background: isOpen ? 'transparent' : 'linear-gradient(145deg, rgba(0,0,0,0.7), rgba(20,20,30,0.85))',
        }}
        aria-label="Toggle music controls"
      >
        <Music className={`w-5 h-5 transition-colors ${isPlaying ? 'text-accent' : 'text-white/70'}`} />
        {/* Playing indicator */}
        {isPlaying && !isOpen && (
          <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 flex gap-0.5">
            {[...Array(3)].map((_, i) => (
              <span 
                key={i}
                className="w-0.5 bg-accent rounded-full"
                style={{
                  height: '4px',
                  animation: `musicBar 0.5s ease-in-out infinite ${i * 0.1}s`,
                }}
              />
            ))}
          </span>
        )}
      </button>

      {/* Expanded Panel */}
      <div
        className={`absolute top-0 right-0 w-64 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden transition-all duration-300 origin-top-right ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-90 -translate-y-2 pointer-events-none'
        }`}
        style={{
          background: 'linear-gradient(145deg, rgba(0,0,0,0.85), rgba(20,20,30,0.95))',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              isPlaying 
                ? 'bg-gradient-to-br from-fire-primary/30 to-water-primary/30' 
                : 'bg-white/10'
            }`}>
              <Music className={`w-4 h-4 ${isPlaying ? 'text-accent' : 'text-white/50'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white/90 truncate">{truncatedTitle}</p>
              <p className="text-[10px] text-white/40">{isPlaying ? '♪ Playing' : '♪ Paused'}</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4 text-white/50" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div 
              className="h-2 bg-white/10 rounded-full cursor-pointer overflow-hidden group"
              onClick={handleSeek}
            >
              <div 
                className="h-full rounded-full transition-all duration-150 relative"
                style={{ 
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, hsl(var(--fire-primary)), hsl(var(--accent)), hsl(var(--water-primary)))'
                }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-white/40">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Play/Pause Button */}
          <div className="flex justify-center">
            <button
              onClick={handleToggle}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 ${
                isPlaying 
                  ? 'bg-gradient-to-r from-fire-primary to-water-primary shadow-lg shadow-accent/30' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white/70 ml-1" />
              )}
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 px-2">
            <button 
              onClick={() => {
                const newVol = volume > 0 ? 0 : 0.3;
                setVolume(newVol);
                if (audioElement) audioElement.volume = newVol;
              }}
              className="text-white/60 hover:text-white/90 transition-colors"
            >
              {volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="flex-1 h-1.5 rounded-full appearance-none cursor-pointer
                         [&::-webkit-slider-runnable-track]:rounded-full
                         [&::-webkit-slider-runnable-track]:bg-white/20
                         [&::-webkit-slider-thumb]:appearance-none
                         [&::-webkit-slider-thumb]:w-3
                         [&::-webkit-slider-thumb]:h-3
                         [&::-webkit-slider-thumb]:rounded-full
                         [&::-webkit-slider-thumb]:bg-white
                         [&::-webkit-slider-thumb]:shadow-sm
                         [&::-webkit-slider-thumb]:cursor-pointer
                         [&::-moz-range-track]:rounded-full
                         [&::-moz-range-track]:bg-white/20
                         [&::-moz-range-thumb]:border-none
                         [&::-moz-range-thumb]:w-3
                         [&::-moz-range-thumb]:h-3
                         [&::-moz-range-thumb]:rounded-full
                         [&::-moz-range-thumb]:bg-white"
              aria-label="Volume control"
            />
            <span className="text-[10px] text-white/40 w-8 text-right">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes musicBar {
          0%, 100% { height: 4px; }
          50% { height: 8px; }
        }
      `}</style>
    </div>
  );
};

export default MusicToggle;