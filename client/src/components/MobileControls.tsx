import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function MobileControls() {
  const { camera, gl } = useThree();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const PI_2 = Math.PI / 2;

  useEffect(() => {
    const canvas = gl.domElement;

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      
      const touch = event.touches[0];
      
      if (touchStartRef.current) {
        const deltaX = touch.clientX - touchStartRef.current.x;
        const deltaY = touch.clientY - touchStartRef.current.y;

        euler.current.setFromQuaternion(camera.quaternion);
        euler.current.y -= deltaX * 0.003;
        euler.current.x -= deltaY * 0.003;
        euler.current.x = Math.max(-PI_2, Math.min(PI_2, euler.current.x));

        camera.quaternion.setFromEuler(euler.current);
      }

      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const onTouchEnd = () => {
      touchStartRef.current = null;
    };

    canvas.addEventListener('touchmove', onTouchMove);
    canvas.addEventListener('touchend', onTouchEnd);

    return () => {
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [camera, gl]);

  useFrame((state, delta) => {
    if (!window.mobileJoystickDirection) return;
    
    const moveDirection = window.mobileJoystickDirection;
    if (moveDirection.x === 0 && moveDirection.y === 0) return;

    const speed = 8;
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, new THREE.Vector3(0, 1, 0));

    camera.position.addScaledVector(forward, -moveDirection.y * speed * delta);
    camera.position.addScaledVector(right, moveDirection.x * speed * delta);
    camera.position.y = 2;
    
    console.log('Camera moving:', { x: moveDirection.x.toFixed(2), y: moveDirection.y.toFixed(2) });
  });

  return null;
}
