# VR Zoo Tour - Technical Report

## 1. Objective

The primary objective of this project is to develop an interactive Virtual Reality (VR) zoo environment that enables users to explore various animal enclosures virtually. The application aims to provide an immersive educational experience where users can navigate through a digital zoo, observe 3D animal models in their enclosures, and access educational information about different species. The implementation leverages web-based technologies to create a VR experience accessible through standard web browsers with VR headset support.

## 2. Introduction

Virtual Reality has emerged as a powerful medium for creating immersive educational experiences. The VR Zoo Tour project represents an innovative approach to wildlife education, allowing users to explore a virtual zoo environment without physical constraints. This application provides an interactive 3D environment where users can:

- Navigate through a virtual zoo using keyboard controls or VR controllers
- Explore multiple animal enclosures including savanna, jungle, and aviary habitats
- Observe 3D animated animal models including lions, giraffes, and tropical parrots
- Access educational information panels with interesting facts about each animal
- Experience spatial audio that enhances immersion
- Switch between traditional desktop viewing and full VR immersion modes

The application is built using modern web technologies, specifically React Three Fiber (R3F), which provides a React-based abstraction over Three.js. This approach enables cross-platform compatibility and accessibility, as users can experience the zoo through standard web browsers on desktop computers or VR-enabled devices.

## 3. Description (Procedure/Steps)

### 3.1 Scene Setup and Initialization

The application initializes a 3D scene using React Three Fiber's Canvas component, which serves as the WebGL renderer container. The scene is configured with:

- **Camera Configuration**: A perspective camera positioned at coordinates (0, 2, 15) with a 75-degree field of view
- **WebGL Renderer**: Configured with antialiasing and high-performance settings
- **VR Support**: Enabled through WebXR API integration (`gl.xr.enabled = true`)
- **Shadow Mapping**: Enabled for realistic lighting and shadow effects

**Comparison with Unity**: This is analogous to Unity's scene setup where you configure the Main Camera, enable XR Plugin Management, and set rendering quality in Project Settings. Both approaches initialize the 3D environment with camera, renderer, and VR capabilities.

### 3.2 Environment Construction

#### 3.2.1 Terrain and Ground

The zoo environment consists of multiple ground layers:

- **Base Ground**: A 100x100 unit plane with grass texture, using texture wrapping (repeat 20x20) for seamless tiling
- **Pavement Paths**: Multiple plane geometries with asphalt texture positioned at y=0.02 to prevent z-fighting
- **Enclosure Floors**: Individual ground planes for each enclosure with type-specific textures (grass or sand)

**Comparison with Unity**: Similar to Unity's Terrain system or creating Plane GameObjects with tiled materials. The texture repeat settings correspond to Unity's Tiling properties in Material shaders. The y-offset positioning is equivalent to Unity's layer ordering or slight position adjustments to avoid rendering conflicts.

#### 3.2.2 Zoo Perimeter and Entrance

The zoo boundary is constructed using box geometries forming a perimeter fence:

- **Fence Walls**: Box geometries (0.2 x 2.5 x 35 units) positioned to form four walls
- **Entrance Gap**: A 6-unit opening in the front wall for entry
- **Entrance Structure**: Two vertical posts with a horizontal beam and 3D text label "MITS ZOO"

**Comparison with Unity**: This is equivalent to creating Cube GameObjects for walls, positioning them to form a perimeter, and using TextMeshPro for 3D text. Both approaches use primitive shapes to construct architectural elements.

#### 3.2.3 Skybox

A spherical geometry with inverted normals (BackSide rendering) creates the sky:

- **Sphere Geometry**: 50-unit radius sphere encompassing the entire scene
- **Sky Texture**: Applied to create realistic sky appearance
- **Back-face Rendering**: Renders the interior of the sphere visible to the camera

**Comparison with Unity**: This is functionally identical to Unity's Skybox system. Unity typically uses a Skybox material with a 6-sided cubemap or panoramic texture, while this implementation uses a sphere with a single texture, but both achieve the same visual result.

### 3.3 Lighting System

The scene implements a multi-light setup:

- **Ambient Light**: Intensity 0.6 providing base illumination to all objects
- **Primary Directional Light**: Position (10, 20, 10), intensity 1.0, with shadow casting enabled and 2048x2048 shadow map resolution
- **Secondary Directional Light**: Position (-10, 10, -10), intensity 0.3 for fill lighting

**Comparison with Unity**: This directly mirrors Unity's lighting workflow. The ambient light corresponds to Unity's Environment Lighting, while directional lights are identical to Unity's Directional Light components. Shadow map resolution settings are comparable to Unity's Shadow Resolution quality settings in the Light component.

### 3.4 Animal Enclosures

Enclosures are created as reusable components with three types:

#### 3.4.1 Enclosure Structure

Each enclosure consists of:

- **Ground Plane**: Sized according to enclosure dimensions with type-specific texture
- **Fence Walls**: Three sides enclosed (fourth side open for viewing), created using:
  - Box geometries for horizontal beams with wood texture
  - Cylindrical posts spaced every 0.5 units for vertical supports
- **Decorative Elements**: Type-specific props (rocks for savanna, trees for jungle, perches for aviary)

**Comparison with Unity**: This is similar to creating Prefabs in Unity. Each enclosure type would be a prefab variant with configurable properties (position, size, type). The fence construction uses instantiated primitives, equivalent to Unity's GameObject.Instantiate for repeating elements like fence posts.

#### 3.4.2 Enclosure Types

- **Savanna**: Sand texture ground with brown/tan coloring, includes cylinder (tree trunk) and sphere (rock) decorations
- **Jungle**: Grass texture with green coloring, features cone geometries (trees) as decorations
- **Aviary**: Light green grass with cylinder geometries representing bird perches

**Comparison with Unity**: This is equivalent to Unity's Material system where you create different materials for each enclosure type and assign conditional decorative GameObjects based on the enclosure variant.

### 3.5 Animal Models and Animation

#### 3.5.1 3D Model Loading

Animals are rendered using GLTF 3D models:

- **Model Loading**: Uses `useGLTF` hook to load .glb files from `/models/` directory
- **Model Instances**: Each model is cloned to allow multiple instances without reloading
- **Scaling and Positioning**: Configurable scale and position properties for each animal

**Comparison with Unity**: This is analogous to Unity's Asset Import system for FBX or GLTF models. The cloning mechanism is similar to Unity's Prefab instantiation. Both systems optimize memory by loading the model once and creating instances.

#### 3.5.2 Procedural Animation

Simple procedural animations are implemented using sine wave functions:

- **Idle Animation**: Slight rotation (Math.sin * 0.1) and vertical bobbing (Math.sin * 0.05)
- **Walk Animation**: Continuous rotation (delta * 0.3) with pronounced vertical movement
- **Fly Animation**: Enhanced vertical oscillation (Math.sin * 0.3) with tilting (z-rotation)

**Comparison with Unity**: This is equivalent to Unity's scripted animations using Mathf.Sin in the Update() method. While Unity also supports the Animator component for complex animations, this simple procedural approach is identical in both engines for basic animations like idle bobbing or rotation.

#### 3.5.3 Animal Labels

Each animal has a 3D text label:

- **Position**: Floating 3 units above the animal
- **Styling**: White color with black outline for visibility
- **Center Alignment**: Anchored at center for consistent positioning

**Comparison with Unity**: This corresponds to Unity's TextMeshPro 3D text, positioned as a child GameObject above the animal. The outline effect matches TextMeshPro's outline settings.

### 3.6 Information Panels

Interactive HTML-based UI panels display animal facts:

- **HTML Integration**: Uses `<Html>` component to embed DOM elements in 3D space
- **Interactivity**: Click to expand/collapse with smooth transitions
- **Content**: Title and bulleted list of educational facts
- **Positioning**: Placed near each enclosure in 3D space

**Comparison with Unity**: This is similar to Unity's World Space Canvas with UI elements. Unity's Canvas set to "World Space" mode allows UI to exist in 3D coordinates. Both systems enable 2D UI elements to be positioned and interact within the 3D environment.

### 3.7 Audio System

The audio system implements spatial and ambient sound:

#### 3.7.1 Ambient Audio

- **Background Music**: Looping audio at 0.2 volume
- **Audio Listener**: Attached to the camera for perspective-based audio
- **Auto-resume**: Handles browser autoplay restrictions with user interaction

**Comparison with Unity**: This is identical to Unity's Audio Listener component attached to the Main Camera and Audio Source components with "Play On Awake" and "Loop" enabled. The volume control matches Unity's Audio Source volume property.

#### 3.7.2 Positional Audio

- **3D Sound Sources**: Positioned at each animal location
- **Reference Distance**: Configurable falloff distance (4-5 units)
- **Looping Sounds**: Continuous ambient animal sounds
- **Playback Rate Variation**: Different speeds for variety (0.85-1.0)

**Comparison with Unity**: This corresponds to Unity's Audio Source with "Spatial Blend" set to 3D (1.0), where "Min Distance" equals the reference distance. The looping and playback rate features are identical. Both systems use 3D audio positioning for immersive sound.

### 3.8 Player Movement and Controls

#### 3.8.1 Desktop Controls

Keyboard-based first-person movement:

- **Input Mapping**: W/S for forward/back, A/D for left/right
- **Camera-relative Movement**: Direction calculated from camera orientation
- **Speed**: 5 units per second
- **Height Lock**: Y-position fixed at 2 units

**Comparison with Unity**: This is equivalent to Unity's Input.GetAxis("Horizontal"/"Vertical") in a first-person controller script. The Transform.forward and Transform.right vectors in Unity match the camera direction calculations here. Both implementations achieve FPS-style camera-relative movement.

#### 3.8.2 Mouse Look (Pointer Lock)

First-person camera rotation:

- **Pointer Lock API**: Captures mouse for continuous rotation
- **Rotation Sensitivity**: Applied to camera euler angles
- **Vertical Clamping**: Prevents over-rotation

**Comparison with Unity**: This is identical to Unity's first-person camera controller using Input.GetAxis("Mouse X"/"Mouse Y") with Cursor.lockState = CursorLockMode.Locked. Both lock the cursor and rotate the camera based on mouse movement.

#### 3.8.3 VR Controls

VR headset and controller support:

- **Locomotion**: Left thumbstick for smooth movement
- **Teleportation**: Right controller raycasting with visual marker
- **Camera-relative Movement**: Direction based on headset orientation
- **Teleport Trigger**: Button press on right controller

**Comparison with Unity**: This corresponds to Unity's XR Interaction Toolkit with Continuous Move Provider and Teleportation Provider. The thumbstick movement and raycasting teleportation are standard XR patterns implemented identically in both engines. Unity's XR Ray Interactor is functionally equivalent to the raycasting implementation here.

### 3.9 VR Integration

WebXR implementation for browser-based VR:

- **XR Session Management**: Detects VR devices and initiates sessions
- **Controller Tracking**: Accesses controller position and orientation
- **Input Sources**: Gamepad API integration for button and thumbstick input
- **Stereo Rendering**: Automatic left/right eye rendering for VR headsets

**Comparison with Unity**: Unity's XR Plugin Management and OpenXR/Oculus Integration packages provide similar functionality. Unity's XR Input system corresponds to the gamepad input handling. Both systems abstract hardware differences and provide standardized controller input. The session management in WebXR mirrors Unity's XRManager for starting/stopping VR sessions.

### 3.10 Performance Optimization

Several optimization techniques are employed:

- **Texture Reuse**: Textures loaded once and shared across multiple objects
- **Model Cloning**: GLTF scenes cloned instead of reloaded
- **Geometry Instancing**: Fence posts use the same geometry repeated
- **Conditional Rendering**: Decorative elements rendered based on enclosure type
- **Shadow Map Resolution**: Balanced at 2048x2048 for quality vs. performance

**Comparison with Unity**: These optimizations mirror Unity's best practices: Material instancing, Prefab instantiation, Static Batching for repeated geometry, and Shadow Quality settings. Both engines benefit from the same fundamental 3D rendering optimizations.

## 4. Development Tools Used

### 4.1 Core Framework and Libraries

#### React Three Fiber (@react-three/fiber)
A React renderer for Three.js that allows declarative 3D scene construction using React components. This provides the foundation for the entire 3D environment.

**Unity Equivalent**: Unity's Scene Hierarchy and GameObject system. While Unity uses an editor-based approach, R3F uses JSX/React components to define the scene structure.

#### Three.js (three)
Low-level WebGL 3D graphics library providing rendering, geometry, materials, lighting, and audio capabilities.

**Unity Equivalent**: Unity's core engine (UnityEngine namespace). Three.js handles rendering, physics, and 3D mathematics similar to Unity's engine layer.

#### Drei (@react-three/drei)
Helper library providing common 3D components and utilities:
- `useGLTF`: Model loading (Unity's AssetDatabase.LoadAssetAtPath)
- `useTexture`: Texture loading (Unity's Resources.Load<Texture>)
- `Text`: 3D text rendering (Unity's TextMeshPro)
- `Html`: 3D-positioned HTML elements (Unity's World Space Canvas)
- `KeyboardControls`: Input management (Unity's Input.GetKey)

### 4.2 Development Technologies

#### TypeScript
Statically typed superset of JavaScript providing type safety, interfaces, and compile-time error checking.

**Unity Equivalent**: C# programming language. Both are strongly-typed languages with similar OOP concepts, interfaces, and compile-time type checking.

#### React
Component-based UI library for building the application structure and managing state.

**Unity Equivalent**: Unity's MonoBehaviour component system. Both use component-based architecture where functionality is encapsulated in reusable components.

#### Vite
Fast build tool and development server with hot module replacement.

**Unity Equivalent**: Unity Editor with Play Mode. Both provide rapid iteration with live updates during development.

### 4.3 Supporting Libraries

#### Framer Motion
Animation library for smooth transitions and UI animations.

**Unity Equivalent**: Unity's Animation system and DOTween. Used for animating UI elements and transitions.

#### Zustand (State Management)
Lightweight state management for React applications.

**Unity Equivalent**: Singleton pattern or ScriptableObjects for game state. Both manage global application state.

#### Drizzle ORM
Database ORM for potential user data, progress tracking, or analytics.

**Unity Equivalent**: Unity's PlayerPrefs or third-party database solutions like SQLite. Both persist application data.

### 4.4 Audio Technologies

#### Three.js Audio System
Built-in spatial audio capabilities:
- AudioListener (Unity's Audio Listener)
- PositionalAudio (Unity's 3D Audio Source)
- Audio (Unity's 2D Audio Source)

Both implement Web Audio API / native audio with identical concepts: listeners, sources, 3D positioning, and falloff curves.

### 4.5 VR Technologies

#### WebXR Device API
Browser standard for VR/AR experiences:
- XR Session management
- Controller tracking
- Stereoscopic rendering

**Unity Equivalent**: Unity's XR SDK (OpenXR, Oculus Integration, etc.). Both provide abstracted access to VR hardware with similar APIs for controllers, tracking, and rendering.

### 4.6 3D Model Format

#### GLTF/GLB Format
Industry-standard 3D model format (.glb files) supporting:
- Geometry and materials
- Textures embedded
- Animations (if present)
- Efficient binary format

**Unity Equivalent**: FBX format or Unity's Prefab system. Both are portable 3D asset formats that bundle geometry, materials, and textures.

### 4.7 Build and Deployment

#### Node.js Runtime
JavaScript runtime for development and server operations.

#### Express Server
Web server for serving the application and assets.

**Unity Equivalent**: Unity's Build System for creating WebGL builds. Both compile/bundle the application for web deployment. Unity WebGL builds also require a web server to serve assets.

### 4.8 Texture and Asset Pipeline

#### Public Assets Directory
Organized folder structure:
- `/textures/`: Grass, sand, wood, sky, asphalt PNG/JPG files
- `/models/`: Lion, giraffe, bird GLB 3D models
- `/sounds/`: Background music and animal sounds MP3 files

**Unity Equivalent**: Unity's Assets folder with organized subdirectories (Textures, Models, Audio). Both use a structured asset organization system that the engine/framework loads from.

## 5. Implementation Comparison Summary

### Key Similarities Between React Three Fiber and Unity:

| Concept | React Three Fiber | Unity |
|---------|------------------|-------|
| **Scene Graph** | Nested React components | GameObject hierarchy |
| **Camera** | `<PerspectiveCamera>` or useThree().camera | Main Camera GameObject |
| **3D Objects** | `<mesh>`, `<group>` | GameObject with MeshRenderer |
| **Materials** | `<meshStandardMaterial>` | Material component |
| **Lighting** | `<ambientLight>`, `<directionalLight>` | Light components |
| **Textures** | useTexture() hook | Texture2D assets |
| **3D Models** | useGLTF() hook | Imported FBX/GLTF |
| **Animation** | useFrame() hook | Update() method |
| **Input** | KeyboardControls, pointer events | Input.GetKey(), Input.GetAxis() |
| **Audio** | PositionalAudio, Audio | AudioSource, AudioListener |
| **VR Support** | WebXR API | XR Plugin Management |
| **Components** | React components | MonoBehaviour scripts |
| **State Management** | useState, Zustand | Class fields, ScriptableObjects |

### Workflow Similarities:

1. **Scene Setup**: Both start by creating a scene/canvas with camera and lighting
2. **Asset Import**: Both load external 3D models and textures into the project
3. **Component Architecture**: Both use reusable components (React components vs. Prefabs)
4. **Update Loop**: Both have frame-based update loops (useFrame vs. Update)
5. **Event Handling**: Both respond to user input through input systems
6. **VR Development**: Both support VR through standard APIs (WebXR vs. OpenXR)

### Philosophical Differences:

- **Unity**: Editor-first visual development with C# scripting
- **React Three Fiber**: Code-first declarative development with TypeScript/JavaScript

Both approaches achieve the same results using different methodologies suited to their respective ecosystems.

## 6. Conclusion

The VR Zoo Tour project successfully demonstrates how modern web technologies can create immersive VR experiences comparable to traditional game engine implementations. By leveraging React Three Fiber, the application achieves feature parity with Unity-based VR applications while offering web-based accessibility and cross-platform compatibility.

The implementation showcases industry-standard 3D development practices including:
- Component-based architecture
- Efficient asset management
- Spatial audio integration
- VR input handling
- Performance optimization

The parallels between React Three Fiber and Unity development validate that core 3D programming concepts remain consistent across platforms, with the primary differences being syntax and tooling rather than fundamental approaches to building interactive 3D environments.
