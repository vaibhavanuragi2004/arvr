import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function AudioManager() {
  const { camera } = useThree();
  const ambientSoundRef = useRef<THREE.Audio | null>(null);
  const animalSoundsRef = useRef<THREE.Audio[]>([]);
  const cleanupHandlersRef = useRef<(() => void)[]>([]);

  useEffect(() => {
    let isMounted = true;
    const audioListener = new THREE.AudioListener();
    camera.add(audioListener);

    const audioLoader = new THREE.AudioLoader();

    const ambientSound = new THREE.Audio(audioListener);
    let ambientClickHandler: (() => void) | null = null;
    
    audioLoader.load('/sounds/background.mp3', (buffer) => {
      if (!isMounted) return;
      
      ambientSound.setBuffer(buffer);
      ambientSound.setLoop(true);
      ambientSound.setVolume(0.2);
      ambientSound.play();
      
      if (audioListener.context.state === 'suspended') {
        ambientClickHandler = () => {
          audioListener.context.resume().then(() => {
            if (!ambientSound.isPlaying) {
              ambientSound.play();
            }
          });
        };
        document.addEventListener('click', ambientClickHandler, { once: true });
        cleanupHandlersRef.current.push(() => {
          if (ambientClickHandler) {
            document.removeEventListener('click', ambientClickHandler);
          }
        });
      }
    });
    ambientSoundRef.current = ambientSound;

    const animalAudioData: Array<{ soundUrl: string; volume: number; playbackRate?: number; delay?: number }> = [
      { soundUrl: '/sounds/hit.mp3', volume: 0.2, playbackRate: 1.0 },
      { soundUrl: '/sounds/hit.mp3', volume: 0.15, playbackRate: 0.85, delay: 0.3 },
      { soundUrl: '/sounds/success.mp3', volume: 0.25, playbackRate: 1.0 },
    ];

    animalAudioData.forEach(({ soundUrl, volume, playbackRate = 1.0, delay = 0 }) => {
      const sound = new THREE.Audio(audioListener);
      let animalClickHandler: (() => void) | null = null;
      
      audioLoader.load(soundUrl, (buffer) => {
        if (!isMounted) return;
        
        sound.setBuffer(buffer);
        sound.setLoop(true);
        sound.setVolume(volume);
        sound.playbackRate = playbackRate;
        
        setTimeout(() => {
          sound.play();
        }, delay * 1000);
        
        if (audioListener.context.state === 'suspended') {
          animalClickHandler = () => {
            audioListener.context.resume().then(() => {
              if (!sound.isPlaying) {
                sound.play();
              }
            });
          };
          document.addEventListener('click', animalClickHandler, { once: true });
          cleanupHandlersRef.current.push(() => {
            if (animalClickHandler) {
              document.removeEventListener('click', animalClickHandler);
            }
          });
        }

        animalSoundsRef.current.push(sound);
      });
    });

    return () => {
      isMounted = false;
      camera.remove(audioListener);
      if (ambientSoundRef.current) {
        ambientSoundRef.current.stop();
        ambientSoundRef.current = null;
      }
      animalSoundsRef.current.forEach(sound => sound.stop());
      cleanupHandlersRef.current.forEach(cleanup => cleanup());
      animalSoundsRef.current = [];
      cleanupHandlersRef.current = [];
    };
  }, [camera]);

  return null;
}
