import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function VRControls() {
  const { gl, camera } = useThree();
  const moveSpeed = useRef(3);
  const direction = useRef(new THREE.Vector3());
  const controllersRef = useRef<any[]>([]);

  useEffect(() => {
    const controller1 = gl.xr.getController(0);
    const controller2 = gl.xr.getController(1);
    
    controllersRef.current = [controller1, controller2];
    
    camera.add(controller1);
    camera.add(controller2);

    return () => {
      camera.remove(controller1);
      camera.remove(controller2);
    };
  }, [gl, camera]);

  useFrame((state, delta) => {
    if (!gl.xr.isPresenting) return;

    const session = gl.xr.getSession();
    if (!session) return;

    session.inputSources.forEach((source) => {
      if (source.handedness === 'left' && source.gamepad) {
        const gamepad = source.gamepad;
        if (gamepad.axes.length >= 4) {
          const x = gamepad.axes[2];
          const y = gamepad.axes[3];

          if (Math.abs(x) > 0.1 || Math.abs(y) > 0.1) {
            const cameraDirection = new THREE.Vector3();
            camera.getWorldDirection(cameraDirection);
            cameraDirection.y = 0;
            cameraDirection.normalize();

            const right = new THREE.Vector3();
            right.crossVectors(cameraDirection, new THREE.Vector3(0, 1, 0));

            direction.current.set(0, 0, 0);
            direction.current.addScaledVector(cameraDirection, -y);
            direction.current.addScaledVector(right, x);
            direction.current.normalize();

            camera.position.addScaledVector(direction.current, moveSpeed.current * delta);
          }
        }
      }
    });
  });

  return null;
}
