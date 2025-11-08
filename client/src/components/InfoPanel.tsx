import { Html } from "@react-three/drei";
import { useState } from "react";

interface InfoPanelProps {
  position: [number, number, number];
  title: string;
  facts: string[];
}

export function InfoPanel({ position, title, facts }: InfoPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <group position={position}>
      <Html
        transform
        occlude
        style={{
          transition: 'all 0.2s',
          pointerEvents: 'all',
        }}
      >
        <div
          style={{
            background: 'rgba(0, 0, 0, 0.85)',
            color: 'white',
            padding: isOpen ? '16px' : '12px',
            borderRadius: '12px',
            minWidth: isOpen ? '300px' : '120px',
            maxWidth: '350px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
            cursor: 'pointer',
            border: '2px solid #4CAF50',
          }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <h3 style={{ 
            margin: '0 0 8px 0', 
            fontSize: '18px', 
            fontWeight: 'bold',
            color: '#4CAF50'
          }}>
            {isOpen ? '📖' : 'ℹ️'} {title}
          </h3>
          
          {isOpen && (
            <div>
              <p style={{ 
                margin: '0 0 8px 0', 
                fontSize: '12px', 
                color: '#aaa',
                fontStyle: 'italic'
              }}>
                Click to close
              </p>
              {facts.map((fact, index) => (
                <p key={index} style={{ 
                  margin: '8px 0', 
                  fontSize: '14px',
                  lineHeight: '1.5'
                }}>
                  • {fact}
                </p>
              ))}
            </div>
          )}
          
          {!isOpen && (
            <p style={{ 
              margin: '4px 0 0 0', 
              fontSize: '12px', 
              color: '#aaa'
            }}>
              Click to learn more
            </p>
          )}
        </div>
      </Html>
    </group>
  );
}
