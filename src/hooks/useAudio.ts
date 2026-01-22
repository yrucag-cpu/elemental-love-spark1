import { useCallback, useRef, useEffect, useState } from 'react';

type SoundType = 'cardFlip' | 'match' | 'transition' | 'blow' | 'celebration' | 'click' | 'bushRustle' | 'waterRipple' | 'fire' | 'nightBird' | 'owlHoot' | 'firework';
type AmbientScene = 'garden' | 'bakery' | 'home';

// Zero-latency synthesized audio using Web Audio API
export const useAudio = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const backgroundOscillatorsRef = useRef<OscillatorNode[]>([]);
  const backgroundGainRef = useRef<GainNode | null>(null);
  const isPlayingMusicRef = useRef(false);
  const ambientSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const ambientGainRef = useRef<GainNode | null>(null);
  const isPlayingAmbientRef = useRef(false);

  // Initialize AudioContext with minimum latency
  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
        latencyHint: 'interactive',
      });
      setIsInitialized(true);
    }
    
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    
    return audioContextRef.current;
  }, []);

  // Pre-initialize on first user interaction
  useEffect(() => {
    const handleInteraction = () => {
      initAudioContext();
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
    
    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    
    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, [initAudioContext]);

  // Synthesized sound generators - instant playback
  const playSound = useCallback((type: SoundType, volume: number = 0.3) => {
    try {
      const context = initAudioContext();
      const now = context.currentTime;

      switch (type) {
        case 'click': {
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(800, now);
          osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
          gain.gain.setValueAtTime(volume * 0.4, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
          osc.connect(gain).connect(context.destination);
          osc.start(now);
          osc.stop(now + 0.05);
          break;
        }

        case 'cardFlip': {
          const bufferSize = context.sampleRate * 0.1;
          const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
          }
          const source = context.createBufferSource();
          source.buffer = buffer;
          const filter = context.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(2000, now);
          filter.frequency.exponentialRampToValueAtTime(500, now + 0.1);
          const gain = context.createGain();
          gain.gain.setValueAtTime(volume * 0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
          source.connect(filter).connect(gain).connect(context.destination);
          source.start(now);
          break;
        }

        case 'match': {
          const frequencies = [523, 659, 784];
          frequencies.forEach((freq, i) => {
            const osc = context.createOscillator();
            const gain = context.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            const startTime = now + i * 0.08;
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(volume * 0.25, startTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);
            osc.connect(gain).connect(context.destination);
            osc.start(startTime);
            osc.stop(startTime + 0.15);
          });
          break;
        }

        case 'blow': {
          const duration = 0.8;
          const bufferSize = context.sampleRate * duration;
          const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            const envelope = Math.sin((i / bufferSize) * Math.PI);
            data[i] = (Math.random() * 2 - 1) * envelope;
          }
          const source = context.createBufferSource();
          source.buffer = buffer;
          const filter = context.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(400, now);
          filter.frequency.linearRampToValueAtTime(800, now + duration / 2);
          filter.frequency.linearRampToValueAtTime(300, now + duration);
          const gain = context.createGain();
          gain.gain.setValueAtTime(volume * 0.4, now);
          source.connect(filter).connect(gain).connect(context.destination);
          source.start(now);
          break;
        }

        case 'celebration': {
          const baseFreqs = [262, 330, 392, 523];
          baseFreqs.forEach((freq, i) => {
            const osc = context.createOscillator();
            const gain = context.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            const startTime = now + i * 0.05;
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(volume * 0.2, startTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.6);
            osc.connect(gain).connect(context.destination);
            osc.start(startTime);
            osc.stop(startTime + 0.6);
          });
          for (let i = 0; i < 5; i++) {
            const osc = context.createOscillator();
            const gain = context.createGain();
            osc.type = 'sine';
            osc.frequency.value = 1000 + Math.random() * 2000;
            const startTime = now + 0.2 + i * 0.1;
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(volume * 0.1, startTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.1);
            osc.connect(gain).connect(context.destination);
            osc.start(startTime);
            osc.stop(startTime + 0.1);
          }
          break;
        }

        case 'transition': {
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(200, now);
          osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
          osc.frequency.exponentialRampToValueAtTime(400, now + 0.3);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(volume * 0.2, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          const filter = context.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 3000;
          osc.connect(filter).connect(gain).connect(context.destination);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        }

        case 'bushRustle': {
          const duration = 0.4;
          const bufferSize = context.sampleRate * duration;
          const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            const mod = Math.sin(i * 0.01) * 0.5 + 0.5;
            data[i] = (Math.random() * 2 - 1) * mod * (1 - i / bufferSize);
          }
          const source = context.createBufferSource();
          source.buffer = buffer;
          const filter = context.createBiquadFilter();
          filter.type = 'highpass';
          filter.frequency.value = 2000;
          const gain = context.createGain();
          gain.gain.setValueAtTime(volume * 0.25, now);
          source.connect(filter).connect(gain).connect(context.destination);
          source.start(now);
          break;
        }

        case 'waterRipple': {
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1200, now);
          osc.frequency.exponentialRampToValueAtTime(400, now + 0.2);
          gain.gain.setValueAtTime(volume * 0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain).connect(context.destination);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        }

        case 'fire': {
          for (let i = 0; i < 3; i++) {
            const bufferSize = context.sampleRate * 0.05;
            const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
            const data = buffer.getChannelData(0);
            for (let j = 0; j < bufferSize; j++) {
              data[j] = (Math.random() * 2 - 1) * (1 - j / bufferSize);
            }
            const source = context.createBufferSource();
            source.buffer = buffer;
            const filter = context.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = 1000 + Math.random() * 1000;
            const gain = context.createGain();
            const startTime = now + i * 0.1 + Math.random() * 0.05;
            gain.gain.setValueAtTime(volume * 0.15, startTime);
            source.connect(filter).connect(gain).connect(context.destination);
            source.start(startTime);
          }
          break;
        }

        case 'nightBird': {
          // Nightingale-like chirp
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(2000 + Math.random() * 500, now);
          osc.frequency.exponentialRampToValueAtTime(1500, now + 0.1);
          osc.frequency.exponentialRampToValueAtTime(2200, now + 0.15);
          osc.frequency.exponentialRampToValueAtTime(1800, now + 0.25);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(volume * 0.15, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain).connect(context.destination);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        }

        case 'owlHoot': {
          // Owl hoot - lower frequency
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(400, now);
          osc.frequency.exponentialRampToValueAtTime(350, now + 0.3);
          osc.frequency.exponentialRampToValueAtTime(300, now + 0.6);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(volume * 0.2, now + 0.1);
          gain.gain.setValueAtTime(volume * 0.2, now + 0.4);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
          osc.connect(gain).connect(context.destination);
          osc.start(now);
          osc.stop(now + 0.7);
          break;
        }

        case 'firework': {
          // Whoosh up sound
          const osc1 = context.createOscillator();
          const gain1 = context.createGain();
          osc1.type = 'sawtooth';
          osc1.frequency.setValueAtTime(150, now);
          osc1.frequency.exponentialRampToValueAtTime(600, now + 0.25);
          gain1.gain.setValueAtTime(volume * 0.15, now);
          gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          const filter1 = context.createBiquadFilter();
          filter1.type = 'lowpass';
          filter1.frequency.value = 2000;
          osc1.connect(filter1).connect(gain1).connect(context.destination);
          osc1.start(now);
          osc1.stop(now + 0.25);
          
          // Pop/explosion sound with sparkle
          setTimeout(() => {
            const ctx = audioContextRef.current;
            if (!ctx) return;
            const popNow = ctx.currentTime;
            
            // Burst noise
            const bufferSize = ctx.sampleRate * 0.12;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
              data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
            }
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = 1200;
            filter.Q.value = 0.7;
            const popGain = ctx.createGain();
            popGain.gain.setValueAtTime(volume * 0.3, popNow);
            popGain.gain.exponentialRampToValueAtTime(0.001, popNow + 0.12);
            source.connect(filter).connect(popGain).connect(ctx.destination);
            source.start();
            
            // Sparkle tones
            [1200, 1600, 2000].forEach((freq, i) => {
              const sparkOsc = ctx.createOscillator();
              const sparkGain = ctx.createGain();
              sparkOsc.type = 'sine';
              sparkOsc.frequency.value = freq;
              const sparkStart = popNow + i * 0.03;
              sparkGain.gain.setValueAtTime(volume * 0.1, sparkStart);
              sparkGain.gain.exponentialRampToValueAtTime(0.001, sparkStart + 0.15);
              sparkOsc.connect(sparkGain).connect(ctx.destination);
              sparkOsc.start(sparkStart);
              sparkOsc.stop(sparkStart + 0.15);
            });
          }, 250);
          break;
        }
      }
    } catch (error) {
      console.log('Audio playback failed:', error);
    }
  }, [initAudioContext]);

  // Ambient sounds system - continuous nature sounds
  const startAmbientSounds = useCallback((scene: AmbientScene, volume: number = 0.08) => {
    if (isPlayingAmbientRef.current) return;
    
    try {
      const context = initAudioContext();
      
      // Master gain for ambient
      const masterGain = context.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(context.destination);
      ambientGainRef.current = masterGain;
      
      if (scene === 'garden') {
        // Crickets - high pitched chirps
        const cricketOsc = context.createOscillator();
        const cricketGain = context.createGain();
        cricketOsc.type = 'sine';
        cricketOsc.frequency.value = 4000;
        
        // Modulate cricket sound
        const cricketLFO = context.createOscillator();
        const cricketLFOGain = context.createGain();
        cricketLFO.frequency.value = 8;
        cricketLFOGain.gain.value = 0.5;
        cricketLFO.connect(cricketLFOGain).connect(cricketGain.gain);
        cricketLFO.start();
        
        cricketGain.gain.value = 0.12;
        cricketOsc.connect(cricketGain).connect(masterGain);
        cricketOsc.start();
        
        // Water - gentle sine wave modulation (pond sounds)
        const waterOsc = context.createOscillator();
        const waterGain = context.createGain();
        waterOsc.type = 'sine';
        waterOsc.frequency.value = 200;
        
        const waterLFO = context.createOscillator();
        const waterLFOGain = context.createGain();
        waterLFO.frequency.value = 0.3;
        waterLFOGain.gain.value = 50;
        waterLFO.connect(waterLFOGain).connect(waterOsc.frequency);
        waterLFO.start();
        
        waterGain.gain.value = 0.06;
        waterOsc.connect(waterGain).connect(masterGain);
        waterOsc.start();
        
        // Wind rustling - gentle white noise
        const windBufferSize = context.sampleRate * 2;
        const windBuffer = context.createBuffer(1, windBufferSize, context.sampleRate);
        const windData = windBuffer.getChannelData(0);
        for (let i = 0; i < windBufferSize; i++) {
          windData[i] = (Math.random() * 2 - 1) * 0.3;
        }
        const windSource = context.createBufferSource();
        windSource.buffer = windBuffer;
        windSource.loop = true;
        const windFilter = context.createBiquadFilter();
        windFilter.type = 'lowpass';
        windFilter.frequency.value = 400;
        const windGain = context.createGain();
        windGain.gain.value = 0.04;
        windSource.connect(windFilter).connect(windGain).connect(masterGain);
        windSource.start();
        ambientSourcesRef.current.push(windSource);
        
        // Night bird calls - random intervals
        const birdInterval = setInterval(() => {
          if (!isPlayingAmbientRef.current) {
            clearInterval(birdInterval);
            return;
          }
          
          const ctx = audioContextRef.current;
          if (!ctx) return;
          
          const now = ctx.currentTime;
          
          // Random bird type
          if (Math.random() > 0.6) {
            // Owl hoot
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(380, now);
            osc.frequency.exponentialRampToValueAtTime(320, now + 0.5);
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(volume * 0.15, now + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
            osc.connect(gain).connect(masterGain);
            osc.start(now);
            osc.stop(now + 0.6);
          } else {
            // Nightingale chirp
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1800 + Math.random() * 400, now);
            osc.frequency.exponentialRampToValueAtTime(1400, now + 0.08);
            osc.frequency.exponentialRampToValueAtTime(2000, now + 0.15);
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(volume * 0.1, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.connect(gain).connect(masterGain);
            osc.start(now);
            osc.stop(now + 0.2);
          }
        }, 5000 + Math.random() * 10000);
        
        // Store for cleanup
        (masterGain as any)._birdInterval = birdInterval;
      }
      
      isPlayingAmbientRef.current = true;
    } catch (error) {
      console.log('Ambient sounds failed:', error);
    }
  }, [initAudioContext]);

  const stopAmbientSounds = useCallback(() => {
    if (ambientGainRef.current) {
      try {
        // Clear any intervals
        const birdInterval = (ambientGainRef.current as any)._birdInterval;
        if (birdInterval) clearInterval(birdInterval);
        
        ambientGainRef.current.disconnect();
      } catch (e) {
        // Already stopped
      }
    }
    ambientSourcesRef.current.forEach(source => {
      try {
        source.stop();
        source.disconnect();
      } catch (e) {
        // Already stopped
      }
    });
    ambientSourcesRef.current = [];
    isPlayingAmbientRef.current = false;
  }, []);

  // Background music - "As It Was" inspired synthesized melody
  const playBackgroundMusic = useCallback((volume: number = 0.12) => {
    if (isPlayingMusicRef.current) return;
    
    try {
      const context = initAudioContext();
      
      const masterGain = context.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(context.destination);
      backgroundGainRef.current = masterGain;
      
      // Create reverb for warmth
      const convolver = context.createConvolver();
      const reverbTime = 2;
      const reverbLength = context.sampleRate * reverbTime;
      const impulse = context.createBuffer(2, reverbLength, context.sampleRate);
      for (let channel = 0; channel < 2; channel++) {
        const channelData = impulse.getChannelData(channel);
        for (let i = 0; i < reverbLength; i++) {
          channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / reverbLength, 2);
        }
      }
      convolver.buffer = impulse;
      
      const dryGain = context.createGain();
      dryGain.gain.value = 0.7;
      const wetGain = context.createGain();
      wetGain.gain.value = 0.3;
      
      dryGain.connect(masterGain);
      convolver.connect(wetGain).connect(masterGain);
      
      // Bass pad - warm drone
      const bassFrequencies = [110, 82.41, 98, 110]; // A2, E2, G2, A2
      const oscillators: OscillatorNode[] = [];
      
      // Create bass drone
      const bassOsc = context.createOscillator();
      const bassGain = context.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.value = 110;
      bassGain.gain.value = 0.15;
      
      const bassLFO = context.createOscillator();
      const bassLFOGain = context.createGain();
      bassLFO.frequency.value = 0.08;
      bassLFOGain.gain.value = 3;
      bassLFO.connect(bassLFOGain).connect(bassOsc.frequency);
      bassLFO.start();
      
      bassOsc.connect(bassGain).connect(dryGain);
      bassOsc.start();
      oscillators.push(bassOsc);
      
      // Melody pad - dreamy synth
      const padNotes = [440, 554.37, 659.25, 554.37]; // A4, C#5, E5, C#5
      padNotes.forEach((freq, i) => {
        const osc = context.createOscillator();
        const gain = context.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.detune.value = (Math.random() - 0.5) * 15;
        gain.gain.value = 0.06 / (i + 1);
        
        // Gentle vibrato
        const lfo = context.createOscillator();
        const lfoGain = context.createGain();
        lfo.frequency.value = 4 + i * 0.5;
        lfoGain.gain.value = 2;
        lfo.connect(lfoGain).connect(osc.frequency);
        lfo.start();
        
        osc.connect(gain).connect(convolver);
        osc.connect(gain).connect(dryGain);
        osc.start();
        oscillators.push(osc);
      });
      
      // High shimmer - sparkle effect
      const shimmerFreqs = [1760, 2093, 2637]; // A6, C7, E7
      shimmerFreqs.forEach((freq, i) => {
        const osc = context.createOscillator();
        const gain = context.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.value = 0.015;
        
        // Amplitude modulation for shimmer
        const tremolo = context.createOscillator();
        const tremoloGain = context.createGain();
        tremolo.frequency.value = 0.5 + i * 0.3;
        tremoloGain.gain.value = 0.01;
        tremolo.connect(tremoloGain).connect(gain.gain);
        tremolo.start();
        
        osc.connect(gain).connect(convolver);
        osc.start();
        oscillators.push(osc);
      });
      
      backgroundOscillatorsRef.current = oscillators;
      isPlayingMusicRef.current = true;
    } catch (error) {
      console.log('Background music failed:', error);
    }
  }, [initAudioContext]);

  const stopBackgroundMusic = useCallback(() => {
    backgroundOscillatorsRef.current.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {
        // Already stopped
      }
    });
    backgroundOscillatorsRef.current = [];
    isPlayingMusicRef.current = false;
  }, []);

  const toggleBackgroundMusic = useCallback(() => {
    if (isPlayingMusicRef.current) {
      stopBackgroundMusic();
    } else {
      playBackgroundMusic();
    }
  }, [playBackgroundMusic, stopBackgroundMusic]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopBackgroundMusic();
      stopAmbientSounds();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopBackgroundMusic, stopAmbientSounds]);

  return {
    playSound,
    playBackgroundMusic,
    stopBackgroundMusic,
    toggleBackgroundMusic,
    startAmbientSounds,
    stopAmbientSounds,
    isInitialized,
    initAudioContext,
  };
};