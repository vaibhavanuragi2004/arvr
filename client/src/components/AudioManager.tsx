import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function AudioManager() {
  const { camera } = useThree();
  const ambientSoundRef = useRef<THREE.Audio | null>(null);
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

    return () => {
      isMounted = false;
      camera.remove(audioListener);
      if (ambientSoundRef.current) {
        ambientSoundRef.current.stop();
        ambientSoundRef.current = null;
      }
      cleanupHandlersRef.current.forEach(cleanup => cleanup());
      cleanupHandlersRef.current = [];
    };
  }, [camera]);

  return null;
}
