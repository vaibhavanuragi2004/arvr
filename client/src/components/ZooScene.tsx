import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Text, useKeyboardControls } from "@react-three/drei";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { VRControls } from "./VRControls";

interface AnimalProps {
  modelPath: string;
  position: [number, number, number];
  scale?: number;
  label: string;
  rotation?: [number, number, number];
}

function Animal({ modelPath, position, scale = 2.5, label, rotation = [0, 0, 0] }: AnimalProps) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={position}>
      <primitive object={scene.clone()} scale={scale} rotation={rotation} />
      <Text
        position={[0, 3, 0]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="black"
      >
        {label}
      </Text>
    </group>
  );
}

function Ground() {
  const grassTexture = useTexture("/textures/grass.png");
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(20, 20);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial map={grassTexture} />
    </mesh>
  );
}

function Sky() {
  const skyTexture = useTexture("/textures/sky.png");

  return (
    <mesh>
      <sphereGeometry args={[50, 32, 32]} />
      <meshBasicMaterial map={skyTexture} side={THREE.BackSide} />
    </mesh>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-10, 10, -10]} intensity={0.3} />
    </>
  );
}

enum Controls {
  forward = 'forward',
  back = 'back',
  left = 'left',
  right = 'right',
}

function Player() {
  const { camera } = useThree();
  const [, get] = useKeyboardControls<Controls>();
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    const { forward, back, left, right } = get();

    const speed = 5;
    direction.current.set(0, 0, 0);

    if (forward) direction.current.z -= 1;
    if (back) direction.current.z += 1;
    if (left) direction.current.x -= 1;
    if (right) direction.current.x += 1;

    if (direction.current.length() > 0) {
      direction.current.normalize();
    }

    const moveX = direction.current.x * speed * delta;
    const moveZ = direction.current.z * speed * delta;

    const forward3 = new THREE.Vector3();
    camera.getWorldDirection(forward3);
    forward3.y = 0;
    forward3.normalize();

    const right3 = new THREE.Vector3();
    right3.crossVectors(forward3, new THREE.Vector3(0, 1, 0));

    camera.position.addScaledVector(forward3, -moveZ);
    camera.position.addScaledVector(right3, moveX);

    camera.position.y = 2;
  });

  return null;
}

export function ZooScene() {
  return (
    <>
      <Lighting />
      <Sky />
      <Ground />
      
      <Animal
        modelPath="/models/lion.glb"
        position={[-8, 0, -5]}
        label="Lion"
        rotation={[0, Math.PI / 4, 0]}
      />
      
      <Animal
        modelPath="/models/elephant.glb"
        position={[8, 0, -5]}
        label="Elephant"
        rotation={[0, -Math.PI / 4, 0]}
      />
      
      <Animal
        modelPath="/models/bird.glb"
        position={[0, 1, -8]}
        label="Tropical Parrot"
        scale={2}
      />
      
      <Player />
      <VRControls />
    </>
  );
}

export { Controls };
