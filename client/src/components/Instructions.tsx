import { useState, useEffect } from 'react';

export function Instructions() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        padding: '20px 30px',
        borderRadius: '12px',
        zIndex: 1000,
        maxWidth: '90%',
        boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
      }}
    >
      <h2 style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: 'bold' }}>
        Welcome to the VR Zoo!
      </h2>
      <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
        <p style={{ margin: '5px 0' }}><strong>Desktop Controls:</strong></p>
        <p style={{ margin: '5px 0', color: '#ffeb3b', fontWeight: 'bold' }}>👉 CLICK SCREEN FIRST to enable controls!</p>
        <p style={{ margin: '5px 0' }}>• WASD or Arrow Keys - Move around</p>
        <p style={{ margin: '5px 0' }}>• Mouse - Look around</p>
        <p style={{ margin: '10px 0 5px 0' }}><strong>Mobile Controls:</strong></p>
        <p style={{ margin: '5px 0' }}>• Drag screen - Look around</p>
        <p style={{ margin: '5px 0' }}>• On-screen joystick - Move around</p>
        <p style={{ margin: '10px 0 5px 0' }}><strong>VR Mode:</strong></p>
        <p style={{ margin: '5px 0' }}>• Click "Enter VR" button to experience in VR headset</p>
      </div>
      <button
        onClick={() => setVisible(false)}
        style={{
          marginTop: '15px',
          padding: '8px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        Got it!
      </button>
    </div>
  );
}
