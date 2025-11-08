# VR Zoo Experience

## Overview

This is a VR-enabled interactive zoo experience built with React Three Fiber and Express. The application allows users to explore a virtual zoo environment in both desktop and VR modes, featuring 3D animals, first-person navigation controls, and WebXR support for immersive virtual reality experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**3D Rendering Engine**
- Built on React Three Fiber (@react-three/fiber) for declarative 3D scenes
- Uses Three.js as the underlying WebGL framework
- Post-processing effects via @react-three/postprocessing
- GLSL shader support for custom visual effects
- Supports both desktop and VR rendering contexts

**VR/XR Implementation**
- WebXR API integration for VR headset support
- Dual control systems:
  - Desktop: Keyboard (WASD) + mouse pointer lock for first-person navigation
  - VR: Controller-based locomotion with thumbstick movement
- Automatic context switching between desktop and VR modes
- VR session management with graceful fallbacks

**UI Framework**
- React with TypeScript for type safety
- Radix UI primitives for accessible component patterns
- Tailwind CSS for utility-first styling
- Custom theme system using CSS variables for dark/light mode support
- Component library following shadcn/ui design patterns

**State Management**
- Zustand stores for lightweight reactive state
- Game phase management (ready/playing/ended states)
- Audio state control with mute/unmute functionality
- TanStack Query for server state management

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- ESM module system throughout
- Development: Vite dev server with HMR
- Production: Bundled with esbuild for optimized builds

**Storage Layer**
- Abstracted storage interface (IStorage) supporting multiple implementations
- In-memory storage (MemStorage) for development
- Drizzle ORM configured for PostgreSQL migrations
- Neon Serverless database connector for production
- Schema-first design with shared types between client/server

**Development Environment**
- Vite for fast frontend development with HMR
- Runtime error overlay for debugging
- TypeScript compilation checking without emit
- Path aliases (@/ for client, @shared/ for shared code)

### External Dependencies

**Database**
- PostgreSQL (via Neon Serverless)
- Drizzle ORM for schema management and migrations
- Connection pooling through @neondatabase/serverless

**3D Assets**
- GLTF/GLB model loading support
- Texture loading with repeat/wrap configurations
- Three.js loaders via @react-three/drei

**UI Components**
- Radix UI component primitives (dialogs, dropdowns, tooltips, etc.)
- Lucide React for icons
- date-fns for date formatting utilities

**Development Tools**
- Vite with React plugin
- esbuild for production bundling
- tsx for TypeScript execution in development
- PostCSS with Tailwind and Autoprefixer

**Key Architectural Decisions**

1. **Dual Rendering Context**: The application maintains compatibility with both traditional web browsers and VR headsets by checking for WebXR support and adapting controls/camera systems accordingly.

2. **Shared Schema Pattern**: Database schemas and types are defined once in `/shared/schema.ts` and used by both client and server, ensuring type safety across the full stack.

3. **Abstracted Storage**: The storage interface allows switching between in-memory and database-backed storage without changing route handlers, facilitating easier testing and development.

4. **Component-First UI**: Following the shadcn/ui pattern, all UI components are versioned in the repository rather than as external dependencies, allowing for full customization.

5. **Asset Pipeline**: Static 3D assets (models, textures, audio) are served directly through Vite's asset handling with explicit inclusion patterns for GLTF/GLB/audio formats.