import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useMemo } from "react";

interface EnclosureProps {
  position: [number, number, number];
  size: [number, number];
  type: 'savanna' | 'jungle' | 'aviary';
}

function Fence({ start, end, height = 2 }: { start: [number, number, number]; end: [number, number, number]; height?: number }) {
  const woodTexture = useTexture("/textures/wood.jpg");
  
  const length = Math.sqrt(
    Math.pow(end[0] - start[0], 2) + 
    Math.pow(end[2] - start[2], 2)
  );
  
  const angle = Math.atan2(end[2] - start[2], end[0] - start[0]);
  const midPoint: [number, number, number] = [
    (start[0] + end[0]) / 2,
    height / 2,
    (start[2] + end[2]) / 2
  ];

  return (
    <group position={midPoint} rotation={[0, angle, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[length, height, 0.1]} />
        <meshStandardMaterial map={woodTexture} color="#8B4513" />
      </mesh>
      {Array.from({ length: Math.floor(length / 0.5) }).map((_, i) => (
        <mesh
          key={i}
          position={[
            -length / 2 + i * 0.5,
            0,
            0
          ]}
          castShadow
        >
          <cylinderGeometry args={[0.05, 0.05, height, 8]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
      ))}
    </group>
  );
}

export function Enclosure({ position, size, type }: EnclosureProps) {
  const [width, depth] = size;
  const [x, y, z] = position;

  const corners = useMemo(() => {
    const halfW = width / 2;
    const halfD = depth / 2;
    return [
      [x - halfW, y, z - halfD] as [number, number, number],
      [x + halfW, y, z - halfD] as [number, number, number],
      [x + halfW, y, z + halfD] as [number, number, number],
      [x - halfW, y, z + halfD] as [number, number, number],
    ];
  }, [x, y, z, width, depth]);

  const grassTexture = useTexture("/textures/grass.png");
  const sandTexture = useTexture("/textures/sand.jpg");

  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(4, 4);
  sandTexture.wrapS = sandTexture.wrapT = THREE.RepeatWrapping;
  sandTexture.repeat.set(4, 4);

  const groundTexture = type === 'savanna' ? sandTexture : grassTexture;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.01, z]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial 
          map={groundTexture} 
          color={type === 'aviary' ? '#90EE90' : type === 'savanna' ? '#D2B48C' : '#228B22'}
        />
      </mesh>

      <Fence start={corners[0]} end={corners[1]} height={1.2} />
      <Fence start={corners[1]} end={corners[2]} height={1.2} />
      <Fence start={corners[2]} end={corners[3]} height={1.2} />
      <Fence start={corners[3]} end={corners[0]} height={1.2} />

      {type === 'savanna' && (
        <>
          <mesh position={[x - width / 4, 0.5, z]} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 1, 8]} />
            <meshStandardMaterial color="#8B4513" />
          </mesh>
          <mesh position={[x + width / 4, 1, z + depth / 4]} castShadow>
            <sphereGeometry args={[0.8, 16, 16]} />
            <meshStandardMaterial color="#A0522D" />
          </mesh>
        </>
      )}

      {type === 'jungle' && (
        <>
          <mesh position={[x - width / 3, 1, z - depth / 3]} castShadow>
            <coneGeometry args={[1, 3, 8]} />
            <meshStandardMaterial color="#2F4F2F" />
          </mesh>
          <mesh position={[x + width / 4, 1.5, z + depth / 4]} castShadow>
            <coneGeometry args={[1.2, 3.5, 8]} />
            <meshStandardMaterial color="#228B22" />
          </mesh>
        </>
      )}

      {type === 'aviary' && (
        <>
          <mesh position={[x, 0.3, z]} castShadow>
            <cylinderGeometry args={[0.4, 0.5, 0.6, 8]} />
            <meshStandardMaterial color="#CD853F" />
          </mesh>
          <mesh position={[x, 0.8, z]} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.4, 6]} />
            <meshStandardMaterial color="#8B4513" />
          </mesh>
        </>
      )}
    </group>
  );
}
