import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AnimatedBushProps {
  position?: [number, number, number];
  scale?: number;
  hasLetter?: boolean;
  onClick?: () => void;
  isRustling?: boolean;
}

const AnimatedBush = ({ 
  position = [0, 0, 0], 
  scale = 1,
  hasLetter = false,
  onClick,
  isRustling = false,
}: AnimatedBushProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const rustleTimeRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  // Wind sway animation
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const baseRotation = Math.sin(clock.elapsedTime * 1.5 + position[0]) * 0.03;
      
      if (isRustling) {
        rustleTimeRef.current += 0.1;
        const rustle = Math.sin(rustleTimeRef.current * 8) * 0.1;
        groupRef.current.rotation.z = baseRotation + rustle;
        groupRef.current.rotation.x = Math.cos(rustleTimeRef.current * 6) * 0.08;
      } else {
        rustleTimeRef.current = 0;
        groupRef.current.rotation.z = baseRotation;
        groupRef.current.rotation.x = 0;
      }
      
      // Hover effect
      if (hovered && hasLetter) {
        groupRef.current.scale.setScalar(scale * 1.05);
      } else {
        groupRef.current.scale.setScalar(scale);
      }
    }
  });

  // Bush geometry - clustered spheres for foliage
  const bushParts = useMemo(() => {
    const parts = [];
    // Main body
    parts.push({ pos: [0, 0.3, 0], size: 0.4, color: '#2d5a2d' });
    parts.push({ pos: [0.15, 0.4, 0.1], size: 0.35, color: '#3a6b3a' });
    parts.push({ pos: [-0.15, 0.35, -0.1], size: 0.3, color: '#2a5a2a' });
    parts.push({ pos: [0.1, 0.5, -0.1], size: 0.25, color: '#4a7a4a' });
    parts.push({ pos: [-0.1, 0.45, 0.15], size: 0.28, color: '#3d6d3d' });
    // Top accent
    parts.push({ pos: [0, 0.6, 0], size: 0.2, color: '#4a8a4a' });
    return parts;
  }, []);

  return (
    <group 
      ref={groupRef} 
      position={position}
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Bush foliage */}
      {bushParts.map((part, i) => (
        <mesh 
          key={i} 
          position={part.pos as [number, number, number]}
          castShadow
        >
          <sphereGeometry args={[part.size, 12, 12]} />
          <meshStandardMaterial 
            color={part.color} 
            roughness={0.8}
            metalness={0}
          />
        </mesh>
      ))}

      {/* Letter hint glow if has letter */}
      {hasLetter && (
        <pointLight 
          color="#ffcc00" 
          intensity={hovered ? 0.8 : 0.3} 
          distance={2}
          position={[0, 0.3, 0.2]}
        />
      )}
    </group>
  );
};

export default AnimatedBush;
