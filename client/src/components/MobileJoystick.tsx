import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    mobileJoystickDirection?: { x: number; y: number };
  }
}

export function MobileJoystick() {
  const [isMobile, setIsMobile] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const joystickRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    window.mobileJoystickDirection = { x: 0, y: 0 };
    
    const checkMobile = () => {
      const hasTouchScreen = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
      const mobile = hasTouchScreen || 
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        (window.innerWidth <= 768);
      
      setIsMobile(true);
      console.log('Mobile/Touch detected:', mobile, 'Has touch:', hasTouchScreen, 'Forcing joystick ON for testing');
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const updateJoystick = (clientX: number, clientY: number) => {
      if (!joystickRef.current) return;
      
      const rect = joystickRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = clientX - centerX;
      const deltaY = clientY - centerY;

      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const maxDistance = 40;

      let x = deltaX;
      let y = deltaY;

      if (distance > maxDistance) {
        x = (deltaX / distance) * maxDistance;
        y = (deltaY / distance) * maxDistance;
      }

      setPosition({ x, y });
      if (window.mobileJoystickDirection) {
        window.mobileJoystickDirection.x = x / maxDistance;
        window.mobileJoystickDirection.y = y / maxDistance;
        console.log('🕹️ Joystick:', window.mobileJoystickDirection.x.toFixed(2), window.mobileJoystickDirection.y.toFixed(2));
      }
    };

    const handleStart = (e: TouchEvent | MouseEvent) => {
      e.preventDefault();
      isDragging.current = true;
      console.log('🎯 Joystick start');
    };

    const handleMove = (e: TouchEvent | MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      updateJoystick(clientX, clientY);
    };

    const handleEnd = (e: TouchEvent | MouseEvent) => {
      e.preventDefault();
      isDragging.current = false;
      setPosition({ x: 0, y: 0 });
      if (window.mobileJoystickDirection) {
        window.mobileJoystickDirection.x = 0;
        window.mobileJoystickDirection.y = 0;
      }
      console.log('🛑 Joystick end');
    };

    const joystick = joystickRef.current;
    if (joystick) {
      joystick.addEventListener('touchstart', handleStart as any, { passive: false });
      joystick.addEventListener('touchmove', handleMove as any, { passive: false });
      joystick.addEventListener('touchend', handleEnd as any, { passive: false });
      
      joystick.addEventListener('mousedown', handleStart as any);
      document.addEventListener('mousemove', handleMove as any);
      document.addEventListener('mouseup', handleEnd as any);
    }

    return () => {
      if (joystick) {
        joystick.removeEventListener('touchstart', handleStart as any);
        joystick.removeEventListener('touchmove', handleMove as any);
        joystick.removeEventListener('touchend', handleEnd as any);
        
        joystick.removeEventListener('mousedown', handleStart as any);
        document.removeEventListener('mousemove', handleMove as any);
        document.removeEventListener('mouseup', handleEnd as any);
      }
    };
  }, []);

  if (!isMobile) return null;

  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: '10px',
          right: '10px',
          background: 'rgba(0,0,0,0.7)',
          color: 'white',
          padding: '10px',
          borderRadius: '8px',
          fontSize: '12px',
          zIndex: 9999,
        }}
      >
        X: {position.x.toFixed(1)} Y: {position.y.toFixed(1)}
      </div>
      <div
        style={{
          position: 'fixed',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          pointerEvents: 'none',
        }}
      >
      <div
        ref={joystickRef}
        style={{
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          backgroundColor: 'rgba(50, 50, 50, 0.6)',
          border: '4px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
          position: 'relative',
          pointerEvents: 'all',
          touchAction: 'none',
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: '2px solid rgba(0, 0, 0, 0.3)',
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
            transition: isDragging.current ? 'none' : 'transform 0.2s',
            pointerEvents: 'none',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
            fontSize: '14px',
            fontWeight: 'bold',
            pointerEvents: 'none',
            textAlign: 'center',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
          }}
        >
          MOVE
        </div>
      </div>
    </div>
    </>
  );
}
