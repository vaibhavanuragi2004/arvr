import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function MobileControls() {
  const { camera, gl } = useThree();
  const [isMobile, setIsMobile] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const PI_2 = Math.PI / 2;
  const moveDirection = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const checkMobile = () => {
      const mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        (window.innerWidth <= 768);
      setIsMobile(mobile);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile) return;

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
  }, [camera, gl, isMobile]);

  useFrame((state, delta) => {
    if (!isMobile || moveDirection.current.x === 0 && moveDirection.current.y === 0) return;

    const speed = 5;
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, new THREE.Vector3(0, 1, 0));

    camera.position.addScaledVector(forward, -moveDirection.current.y * speed * delta);
    camera.position.addScaledVector(right, moveDirection.current.x * speed * delta);
    camera.position.y = 2;
  });

  if (!isMobile) return null;

  const handleJoystickMove = (x: number, y: number) => {
    moveDirection.current = { x, y };
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '20px',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <Joystick onMove={handleJoystickMove} />
    </div>
  );
}

function Joystick({ onMove }: { onMove: (x: number, y: number) => void }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const joystickRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      isDragging.current = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.current || !joystickRef.current) return;
      e.preventDefault();

      const touch = e.touches[0];
      const rect = joystickRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = touch.clientX - centerX;
      const deltaY = touch.clientY - centerY;

      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const maxDistance = 40;

      let x = deltaX;
      let y = deltaY;

      if (distance > maxDistance) {
        x = (deltaX / distance) * maxDistance;
        y = (deltaY / distance) * maxDistance;
      }

      setPosition({ x, y });
      onMove(x / maxDistance, y / maxDistance);
    };

    const handleTouchEnd = (e: TouchEvent) => {
      e.preventDefault();
      isDragging.current = false;
      setPosition({ x: 0, y: 0 });
      onMove(0, 0);
    };

    const joystick = joystickRef.current;
    if (joystick) {
      joystick.addEventListener('touchstart', handleTouchStart, { passive: false });
      joystick.addEventListener('touchmove', handleTouchMove, { passive: false });
      joystick.addEventListener('touchend', handleTouchEnd, { passive: false });
    }

    return () => {
      if (joystick) {
        joystick.removeEventListener('touchstart', handleTouchStart);
        joystick.removeEventListener('touchmove', handleTouchMove);
        joystick.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [onMove]);

  return (
    <div
      ref={joystickRef}
      style={{
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        border: '3px solid rgba(255, 255, 255, 0.5)',
        position: 'relative',
        pointerEvents: 'all',
        touchAction: 'none',
      }}
    >
      <div
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
          transition: isDragging.current ? 'none' : 'transform 0.2s',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          fontSize: '12px',
          fontWeight: 'bold',
          pointerEvents: 'none',
          textAlign: 'center',
        }}
      >
        MOVE
      </div>
    </div>
  );
}
