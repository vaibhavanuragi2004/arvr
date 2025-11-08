import { useState, useEffect } from 'react';

export function VRButton() {
  const [isVRSupported, setIsVRSupported] = useState(false);
  const [isInVR, setIsInVR] = useState(false);

  useEffect(() => {
    if ('xr' in navigator) {
      (navigator as any).xr?.isSessionSupported('immersive-vr').then((supported: boolean) => {
        setIsVRSupported(supported);
      });
    }
  }, []);

  const enterVR = async () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    try {
      const xr = (navigator as any).xr;
      if (!xr) return;

      const gl = canvas.getContext('webgl2', { xrCompatible: true }) as WebGL2RenderingContext & { xr?: any };
      if (!gl) return;

      await gl.makeXRCompatible();

      const session = await xr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking']
      });

      const renderer = (canvas as any).__r3f?.gl;
      if (renderer?.xr) {
        renderer.xr.enabled = true;
        await renderer.xr.setSession(session);
        
        session.addEventListener('end', () => {
          setIsInVR(false);
          renderer.xr.enabled = false;
        });
        
        setIsInVR(true);
      }
    } catch (error) {
      console.error('Failed to enter VR:', error);
    }
  };

  if (!isVRSupported || isInVR) return null;

  return (
    <button
      onClick={enterVR}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        padding: '12px 24px',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        zIndex: 1000,
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#45a049';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#4CAF50';
      }}
    >
      Enter VR
    </button>
  );
}
