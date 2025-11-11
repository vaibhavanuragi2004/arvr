import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Text, useKeyboardControls } from "@react-three/drei";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { VRControls } from "./VRControls";
import { AudioManager } from "./AudioManager";
import { Enclosure } from "./Enclosures";
import { InfoPanel } from "./InfoPanel";
import { MobileControls } from "./MobileControls";

interface AnimalProps {
  modelPath: string;
  position: [number, number, number];
  scale?: number;
  label: string;
  rotation?: [number, number, number];
  animationType?: 'idle' | 'walk' | 'fly';
}

function Animal({ modelPath, position, scale = 2.5, label, rotation = [0, 0, 0], animationType = 'idle' }: AnimalProps) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    timeRef.current += delta;

    switch (animationType) {
      case 'idle':
        groupRef.current.rotation.y = Math.sin(timeRef.current * 0.5) * 0.1;
        groupRef.current.position.y = position[1] + Math.sin(timeRef.current * 2) * 0.05;
        break;
      case 'walk':
        groupRef.current.rotation.y += delta * 0.3;
        groupRef.current.position.y = position[1] + Math.abs(Math.sin(timeRef.current * 4)) * 0.1;
        break;
      case 'fly':
        groupRef.current.position.y = position[1] + Math.sin(timeRef.current * 1.5) * 0.3;
        groupRef.current.rotation.z = Math.sin(timeRef.current * 2) * 0.05;
        break;
    }
  });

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

function Pavement() {
  const asphaltTexture = useTexture("/textures/asphalt.png");
  asphaltTexture.wrapS = asphaltTexture.wrapT = THREE.RepeatWrapping;
  asphaltTexture.repeat.set(3, 3);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2]} receiveShadow>
        <planeGeometry args={[30, 6]} />
        <meshStandardMaterial map={asphaltTexture} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-12, 0.02, -2]} receiveShadow>
        <planeGeometry args={[4, 2]} />
        <meshStandardMaterial map={asphaltTexture} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[12, 0.02, -1.5]} receiveShadow>
        <planeGeometry args={[4, 1]} />
        <meshStandardMaterial map={asphaltTexture} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -5.5]} receiveShadow>
        <planeGeometry args={[4, 9]} />
        <meshStandardMaterial map={asphaltTexture} />
      </mesh>
    </group>
  );
}

function ZooPerimeter() {
  const woodTexture = useTexture("/textures/wood.jpg");
  
  const fenceHeight = 2.5;
  const zooSize = 35;
  const halfSize = zooSize / 2;
  const entranceWidth = 6;
  const frontFenceLength = (zooSize - entranceWidth) / 2;
  
  return (
    <group>
      <mesh position={[-halfSize, fenceHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, fenceHeight, zooSize]} />
        <meshStandardMaterial map={woodTexture} color="#654321" />
      </mesh>
      
      <mesh position={[halfSize, fenceHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, fenceHeight, zooSize]} />
        <meshStandardMaterial map={woodTexture} color="#654321" />
      </mesh>
      
      <mesh position={[0, fenceHeight / 2, -halfSize]} castShadow receiveShadow>
        <boxGeometry args={[zooSize, fenceHeight, 0.2]} />
        <meshStandardMaterial map={woodTexture} color="#654321" />
      </mesh>
      
      <mesh position={[-10.25, fenceHeight / 2, halfSize]} castShadow receiveShadow>
        <boxGeometry args={[frontFenceLength, fenceHeight, 0.2]} />
        <meshStandardMaterial map={woodTexture} color="#654321" />
      </mesh>
      
      <mesh position={[10.25, fenceHeight / 2, halfSize]} castShadow receiveShadow>
        <boxGeometry args={[frontFenceLength, fenceHeight, 0.2]} />
        <meshStandardMaterial map={woodTexture} color="#654321" />
      </mesh>
    </group>
  );
}

function ZooEntrance() {
  const woodTexture = useTexture("/textures/wood.jpg");
  
  return (
    <group position={[0, 0, 17.5]}>
      <mesh position={[-3, 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 4, 0.3]} />
        <meshStandardMaterial map={woodTexture} color="#654321" />
      </mesh>
      
      <mesh position={[3, 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 4, 0.3]} />
        <meshStandardMaterial map={woodTexture} color="#654321" />
      </mesh>
      
      <mesh position={[0, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.6, 0.5, 0.5]} />
        <meshStandardMaterial map={woodTexture} color="#8B4513" />
      </mesh>
      
      <Text
        position={[0, 4.5, 0]}
        fontSize={0.8}
        color="#FFD700"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.08}
        outlineColor="black"
        fontWeight="bold"
      >
        MITS ZOO
      </Text>
    </group>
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
    
    if (forward || back || left || right) {
      console.log('Keys pressed:', { forward, back, left, right });
    }

    const speed = 8;
    direction.current.set(0, 0, 0);

    if (forward) direction.current.z -= 1;
    if (back) direction.current.z += 1;
    if (left) direction.current.x -= 1;
    if (right) direction.current.x += 1;

    if (direction.current.length() > 0) {
      direction.current.normalize();
      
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

      console.log('Camera moved to:', camera.position.x.toFixed(1), camera.position.z.toFixed(1));
    }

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
      <Pavement />
      <ZooPerimeter />
      <ZooEntrance />
      <AudioManager />
      
      <Enclosure position={[-12, 0, -7]} size={[8, 8]} type="savanna" />
      <Animal
        modelPath="/models/lion.glb"
        position={[-12, 1, -7]}
        label="Lion"
        rotation={[0, Math.PI / 4, 0]}
        animationType="walk"
      />
      <InfoPanel
        position={[-15, 1.5, -7]}
        title="African Lion"
        facts={[
          "Lions are the only cats that live in groups called prides",
          "A lion's roar can be heard from up to 5 miles away",
          "They can run up to 50 mph in short bursts",
          "Male lions sleep up to 20 hours a day"
        ]}
      />
      
      <Enclosure position={[12, 0, -7]} size={[10, 10]} type="savanna" />
      <Animal
        modelPath="/models/giraffe.glb"
        position={[12, 2, -7]}
        label="Giraffe"
        scale={4}
        rotation={[0, -Math.PI / 4, 0]}
        animationType="idle"
      />
      <InfoPanel
        position={[17, 1.5, -7]}
        title="Giraffe"
        facts={[
          "Giraffes are the tallest mammals on Earth, reaching up to 18 feet",
          "Their long necks have only 7 vertebrae, same as humans",
          "Each giraffe has a unique spot pattern like human fingerprints",
          "They can run up to 35 mph and only need 30 minutes of sleep per day"
        ]}
      />
      
      <Enclosure position={[0, 0, -13]} size={[6, 6]} type="aviary" />
      <Animal
        modelPath="/models/bird.glb"
        position={[0, 1, -13]}
        label="Tropical Parrot"
        scale={2}
        animationType="fly"
      />
      <InfoPanel
        position={[0, 1.5, -8]}
        title="Tropical Parrot"
        facts={[
          "Parrots are among the most intelligent birds",
          "Some species can live over 80 years",
          "They use their feet to hold and manipulate food",
          "Parrots can learn and mimic human speech"
        ]}
      />
      
      <Player />
      <VRControls />
      <MobileControls />
    </>
  );
}

export { Controls };
