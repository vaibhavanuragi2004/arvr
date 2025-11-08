import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function VRControls() {
  const { gl, camera, scene } = useThree();
  const moveSpeed = useRef(3);
  const direction = useRef(new THREE.Vector3());
  const controllersRef = useRef<any[]>([]);
  const [teleportMarker] = useState(() => {
    const geometry = new THREE.RingGeometry(0.25, 0.3, 32);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x00ff00, 
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7
    });
    return new THREE.Mesh(geometry, material);
  });
  const teleportTarget = useRef<THREE.Vector3 | null>(null);
  const raycaster = useRef(new THREE.Raycaster());

  useEffect(() => {
    const controller1 = gl.xr.getController(0);
    const controller2 = gl.xr.getController(1);
    
    controllersRef.current = [controller1, controller2];
    
    camera.add(controller1);
    camera.add(controller2);
    
    teleportMarker.rotation.x = -Math.PI / 2;
    teleportMarker.visible = false;
    scene.add(teleportMarker);

    return () => {
      camera.remove(controller1);
      camera.remove(controller2);
      scene.remove(teleportMarker);
    };
  }, [gl, camera, scene, teleportMarker]);

  useFrame((state, delta) => {
    if (!gl.xr.isPresenting) return;

    const session = gl.xr.getSession();
    if (!session) return;

    let teleportActive = false;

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

      if (source.handedness === 'right') {
        const controller = controllersRef.current[1];
        if (!controller) return;

        const direction = new THREE.Vector3(0, 0, -1);
        direction.applyQuaternion(controller.quaternion);
        
        raycaster.current.set(controller.position, direction);
        const intersects = raycaster.current.intersectObjects(scene.children, true);
        
        const groundIntersect = intersects.find(i => {
          const obj = i.object as THREE.Mesh;
          return obj.geometry instanceof THREE.PlaneGeometry || 
            (obj.geometry instanceof THREE.BoxGeometry && i.point.y < 0.5);
        });

        if (groundIntersect && source.gamepad) {
          const buttons = source.gamepad.buttons;
          if (buttons.length > 0 && buttons[0].pressed) {
            teleportActive = true;
            teleportMarker.position.copy(groundIntersect.point);
            teleportMarker.position.y = 0.01;
            teleportMarker.visible = true;
            teleportTarget.current = groundIntersect.point.clone();
          } else if (teleportTarget.current && !buttons[0].pressed) {
            camera.position.x = teleportTarget.current.x;
            camera.position.z = teleportTarget.current.z;
            teleportTarget.current = null;
            teleportMarker.visible = false;
          }
        } else {
          teleportMarker.visible = false;
        }
      }
    });

    if (!teleportActive) {
      teleportMarker.visible = false;
    }
  });

  return null;
}
