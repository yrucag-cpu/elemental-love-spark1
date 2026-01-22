import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HiddenObjectProps {
  id: string;
  type: 'fire-flower' | 'water-droplet' | 'heart-crystal' | 'star';
  position: [number, number, number];
  found: boolean;
  onClick: () => void;
  hintMode?: boolean;
}

const HiddenObject = ({ id, type, position, found, onClick, hintMode = false }: HiddenObjectProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const glowRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (groupRef.current && !found) {
      // Floating animation - more dramatic in hint mode
      const floatAmplitude = hintMode ? 0.2 : 0.1;
      const floatSpeed = hintMode ? 3 : 2;
      groupRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * floatSpeed + position[0]) * floatAmplitude;
      groupRef.current.rotation.y = clock.elapsedTime * (hintMode ? 1 : 0.5);
      
      // Pulsing glow - much brighter in hint mode
      if (glowRef.current) {
        const baseIntensity = hintMode ? 1.5 : 0.5;
        const pulseIntensity = hintMode ? 0.8 : 0.3;
        const pulseSpeed = hintMode ? 5 : 3;
        glowRef.current.intensity = baseIntensity + Math.sin(clock.elapsedTime * pulseSpeed) * pulseIntensity;
      }
    }
  });

  if (found) return null;

  const getConfig = () => {
    switch (type) {
      case 'fire-flower':
        return { color: '#ff6b35', glowColor: '#ff8c00', scale: 0.15 };
      case 'water-droplet':
        return { color: '#4da6ff', glowColor: '#00bfff', scale: 0.12 };
      case 'heart-crystal':
        return { color: '#ff69b4', glowColor: '#ff1493', scale: 0.14 };
      case 'star':
        return { color: '#ffd700', glowColor: '#ffec8b', scale: 0.13 };
    }
  };

  const config = getConfig();
  
  // Enhanced scale in hint mode
  const baseScale = hintMode ? config.scale * 1.3 : config.scale;
  const hoverScale = hovered ? baseScale * 1.3 : baseScale;
  const emissiveBoost = hintMode ? 1.5 : 1;

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Main shape */}
      {type === 'fire-flower' && (
        <mesh scale={hoverScale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial 
            color={config.color} 
            emissive={config.color}
            emissiveIntensity={0.5 * emissiveBoost}
          />
        </mesh>
      )}
      
      {type === 'water-droplet' && (
        <mesh scale={hoverScale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial 
            color={config.color} 
            emissive={config.color}
            emissiveIntensity={0.5 * emissiveBoost}
            transparent
            opacity={0.8}
          />
        </mesh>
      )}
      
      {type === 'heart-crystal' && (
        <mesh scale={hoverScale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial 
            color={config.color} 
            emissive={config.color}
            emissiveIntensity={0.6 * emissiveBoost}
          />
        </mesh>
      )}
      
      {type === 'star' && (
        <mesh scale={hoverScale} rotation={[0, 0, Math.PI / 4]}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial 
            color={config.color} 
            emissive={config.color}
            emissiveIntensity={0.7 * emissiveBoost}
          />
        </mesh>
      )}

      {/* Glow light - enhanced in hint mode */}
      <pointLight 
        ref={glowRef}
        color={config.glowColor} 
        intensity={hovered ? (hintMode ? 2.5 : 1) : (hintMode ? 1.5 : 0.5)} 
        distance={hintMode ? 4 : 2}
      />

      {/* Sparkle particles around object - more in hint mode */}
      {[...Array(hintMode ? 8 : 4)].map((_, i) => (
        <mesh 
          key={i}
          position={[
            Math.cos(i * Math.PI / (hintMode ? 4 : 2)) * (hintMode ? 0.35 : 0.2),
            Math.sin(i * Math.PI / (hintMode ? 4 : 2)) * (hintMode ? 0.35 : 0.2),
            0
          ]}
          scale={hintMode ? 0.03 : 0.02}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
};

export default HiddenObject;