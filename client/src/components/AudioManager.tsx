import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function AudioManager() {
  const { camera, scene } = useThree();
  const ambientSoundRef = useRef<THREE.Audio | null>(null);
  const animalSoundsRef = useRef<THREE.PositionalAudio[]>([]);
  const meshesRef = useRef<THREE.Mesh[]>([]);
  const geometriesRef = useRef<THREE.BufferGeometry[]>([]);
  const materialsRef = useRef<THREE.Material[]>([]);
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

    const animalAudioData: Array<{ position: [number, number, number]; soundUrl: string; refDistance: number; volume: number; playbackRate?: number; delay?: number }> = [
      { position: [-12, 0, -7], soundUrl: '/sounds/hit.mp3', refDistance: 5, volume: 0.2, playbackRate: 1.0 },
      { position: [12, 1, -7], soundUrl: '/sounds/hit.mp3', refDistance: 5, volume: 0.15, playbackRate: 0.85, delay: 0.3 },
      { position: [0, 1, -13], soundUrl: '/sounds/success.mp3', refDistance: 4, volume: 0.25, playbackRate: 1.0 },
    ];

    animalAudioData.forEach(({ position, soundUrl, refDistance, volume, playbackRate = 1.0, delay = 0 }) => {
      const sound = new THREE.PositionalAudio(audioListener);
      let animalClickHandler: (() => void) | null = null;
      
      audioLoader.load(soundUrl, (buffer) => {
        if (!isMounted) return;
        
        sound.setBuffer(buffer);
        sound.setRefDistance(refDistance);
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

        const geometry = new THREE.SphereGeometry(0.1, 8, 8);
        const material = new THREE.MeshBasicMaterial({ visible: false });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(...position);
        mesh.add(sound);
        scene.add(mesh);

        animalSoundsRef.current.push(sound);
        meshesRef.current.push(mesh);
        geometriesRef.current.push(geometry);
        materialsRef.current.push(material);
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
      meshesRef.current.forEach(mesh => scene.remove(mesh));
      geometriesRef.current.forEach(geometry => geometry.dispose());
      materialsRef.current.forEach(material => material.dispose());
      cleanupHandlersRef.current.forEach(cleanup => cleanup());
      animalSoundsRef.current = [];
      meshesRef.current = [];
      geometriesRef.current = [];
      materialsRef.current = [];
      cleanupHandlersRef.current = [];
    };
  }, [camera, scene]);

  return null;
}
