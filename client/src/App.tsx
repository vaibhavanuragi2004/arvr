import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import "@fontsource/inter";
import { ZooScene, Controls } from "./components/ZooScene";
import { PointerLockControls } from "./components/PointerLockControls";
import { VRButton } from "./components/VRButton";
import { Instructions } from "./components/Instructions";
import { MobileJoystick } from "./components/MobileJoystick";

const controls = [
  { name: Controls.forward, keys: ["KeyW", "ArrowUp"] },
  { name: Controls.back, keys: ["KeyS", "ArrowDown"] },
  { name: Controls.left, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.right, keys: ["KeyD", "ArrowRight"] },
];

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <KeyboardControls map={controls}>
        <Canvas
          shadows
          camera={{
            position: [0, 2, 15],
            fov: 75,
            near: 0.1,
            far: 1000
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance"
          }}
          onCreated={({ gl }) => {
            gl.xr.enabled = true;
            setLoading(false);
            console.log("VR Zoo Scene Loaded");
          }}
        >
          <color attach="background" args={["#87CEEB"]} />
          
          <Suspense fallback={null}>
            <ZooScene />
          </Suspense>
          
          <PointerLockControls />
        </Canvas>
        
        {!loading && (
          <>
            <Instructions />
            <VRButton />
            <MobileJoystick />
          </>
        )}
      </KeyboardControls>
    </div>
  );
}

export default App;
