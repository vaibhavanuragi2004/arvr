# VR Zoo Assets Guide

## Asset Directory Structure

All assets are stored in the `client/public/` directory and are accessible via URL paths in the code.

```
client/public/
├── models/          # 3D Models (GLB format)
├── textures/        # Image textures (PNG, JPG)
├── sounds/          # Audio files (MP3)
├── fonts/           # Font files
└── geometries/      # Geometry data
```

## Available Assets

### 3D Models (`client/public/models/`)
- **bird.glb** - Tropical parrot model
- **lion.glb** - African lion model
- **giraffe.glb** - African giraffe model (replaced elephant)
- **elephant.glb** - African elephant model (currently unused)

**How to access in code:**
```tsx
// In any React Three Fiber component
import { useGLTF } from "@react-three/drei";

function MyAnimal() {
  const { scene } = useGLTF("/models/lion.glb");
  return <primitive object={scene.clone()} scale={2.5} />;
}
```

### Textures (`client/public/textures/`)
- **grass.png** - Ground grass texture
- **sand.jpg** - Sand/savanna ground texture
- **asphalt.png** - Pavement/path texture
- **wood.jpg** - Fence and structure texture
- **sky.png** - Skybox texture

**How to access in code:**
```tsx
// In any React Three Fiber component
import { useTexture } from "@react-three/drei";

function MyGround() {
  const grassTexture = useTexture("/textures/grass.png");
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(10, 10);
  
  return (
    <mesh>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial map={grassTexture} />
    </mesh>
  );
}
```

### Sounds (`client/public/sounds/`)
- **background.mp3** - Background ambient music
- **hit.mp3** - Sound effect (currently used for lion)
- **success.mp3** - Sound effect (currently used for giraffe)

**How to access in code:**
```tsx
// Using Howler.js library
import { Howl } from 'howler';

const sound = new Howl({
  src: ['/sounds/hit.mp3'],
  volume: 0.5,
  loop: false
});

sound.play();
```

## How Assets Are Accessed

### In Code
Assets in the `public/` folder are accessed using **absolute paths** starting with `/`:

```tsx
// ✓ CORRECT - Absolute path from public folder
useGLTF("/models/lion.glb")
useTexture("/textures/grass.png")

// ✗ WRONG - Don't use relative paths
useGLTF("./models/lion.glb")
useTexture("../textures/grass.png")
```

### File Locations
```
Project Root/
├── client/
│   ├── src/                    # Source code (React components)
│   │   ├── components/
│   │   │   ├── ZooScene.tsx   # Main scene - uses all assets
│   │   │   ├── Enclosures.tsx # Fences - uses wood texture
│   │   │   └── AudioManager.tsx # Sounds - uses audio files
│   │   └── App.tsx
│   └── public/                 # Static assets (accessible via URL)
│       ├── models/            # 3D models
│       ├── textures/          # Images
│       └── sounds/            # Audio
└── server/                     # Backend server code
```

## Unity Comparison

| Unity | This Project |
|-------|--------------|
| `Assets/` folder | `client/public/` folder |
| `.fbx`, `.obj` models | `.glb` models |
| Drag-drop in Inspector | Use file paths in code |
| `Resources.Load()` | `useGLTF()`, `useTexture()` |
| Asset Browser | File system |

## Adding New Assets

### To add a new 3D model:
1. Save `.glb` file to `client/public/models/`
2. Use in code: `useGLTF("/models/yourmodel.glb")`

### To add a new texture:
1. Save image to `client/public/textures/`
2. Use in code: `useTexture("/textures/yourtexture.png")`

### To add a new sound:
1. Save audio to `client/public/sounds/`
2. Use in code: `new Howl({ src: ['/sounds/yoursound.mp3'] })`

## Key Files Using Assets

- **`client/src/components/ZooScene.tsx`** - Main scene (models, textures, sky)
- **`client/src/components/Enclosures.tsx`** - Fences and ground (textures)
- **`client/src/components/AudioManager.tsx`** - Sound system (audio files)

## Notes

- All assets are served statically by Vite during development
- In production builds, assets are bundled and optimized automatically
- GLB is the preferred 3D format (compressed version of GLTF)
- Textures can be PNG or JPG (PNG for transparency, JPG for photos)
