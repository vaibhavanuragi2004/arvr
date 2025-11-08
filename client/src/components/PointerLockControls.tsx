import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function PointerLockControls() {
  const { camera, gl } = useThree();
  const isLocked = useRef(false);
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const PI_2 = Math.PI / 2;

  useEffect(() => {
    const canvas = gl.domElement;

    const onMouseMove = (event: MouseEvent) => {
      if (!isLocked.current) return;

      const movementX = event.movementX || 0;
      const movementY = event.movementY || 0;

      euler.current.setFromQuaternion(camera.quaternion);
      euler.current.y -= movementX * 0.002;
      euler.current.x -= movementY * 0.002;
      euler.current.x = Math.max(-PI_2, Math.min(PI_2, euler.current.x));

      camera.quaternion.setFromEuler(euler.current);
    };

    const onPointerlockChange = () => {
      isLocked.current = document.pointerLockElement === canvas;
    };

    const onPointerlockError = () => {
      console.error('Pointer lock error');
    };

    const onClick = () => {
      if (!isLocked.current) {
        canvas.requestPointerLock();
      }
    };

    canvas.addEventListener('click', onClick);
    document.addEventListener('pointerlockchange', onPointerlockChange);
    document.addEventListener('pointerlockerror', onPointerlockError);
    document.addEventListener('mousemove', onMouseMove);

    return () => {
      canvas.removeEventListener('click', onClick);
      document.removeEventListener('pointerlockchange', onPointerlockChange);
      document.removeEventListener('pointerlockerror', onPointerlockError);
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, [camera, gl]);

  return null;
}
