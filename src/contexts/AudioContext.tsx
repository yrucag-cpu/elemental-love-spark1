import React, { createContext, useContext, useState, useRef, useCallback } from 'react';

interface AudioContextType {
  audioElement: HTMLAudioElement | null;
  setAudioElement: (audio: HTMLAudioElement | null) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  pauseBackgroundMusic: () => void;
  resumeBackgroundMusic: () => void;
  selectedSongId: string | null;
  setSelectedSongId: (id: string | null) => void;
  currentSongTitle: string | null;
  setCurrentSongTitle: (title: string | null) => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [currentSongTitle, setCurrentSongTitle] = useState<string | null>(null);
  const wasPlayingRef = useRef(false);

  const pauseBackgroundMusic = useCallback(() => {
    if (audioElement && isPlaying) {
      wasPlayingRef.current = true;
      audioElement.pause();
      setIsPlaying(false);
    }
  }, [audioElement, isPlaying]);

  const resumeBackgroundMusic = useCallback(() => {
    if (audioElement && wasPlayingRef.current) {
      audioElement.play().catch(console.log);
      setIsPlaying(true);
      wasPlayingRef.current = false;
    }
  }, [audioElement]);

  return (
    <AudioContext.Provider value={{
      audioElement,
      setAudioElement,
      isPlaying,
      setIsPlaying,
      pauseBackgroundMusic,
      resumeBackgroundMusic,
      selectedSongId,
      setSelectedSongId,
      currentSongTitle,
      setCurrentSongTitle,
    }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useGlobalAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useGlobalAudio must be used within an AudioProvider');
  }
  return context;
};
