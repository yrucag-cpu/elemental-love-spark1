import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LetterEnvelope3DProps {
  visible: boolean;
  position?: [number, number, number];
  onClick?: () => void;
}

const LetterEnvelope3D = ({ 
  visible, 
  position = [0, 0.5, 3],
  onClick 
}: LetterEnvelope3DProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const appearProgress = useRef(0);

  // Smooth floating animation
  useFrame(({ clock }) => {
    if (groupRef.current && visible) {
      // Smooth appear animation
      if (appearProgress.current < 1) {
        appearProgress.current = Math.min(appearProgress.current + 0.02, 1);
        const eased = 1 - Math.pow(1 - appearProgress.current, 3);
        groupRef.current.scale.setScalar(eased);
        groupRef.current.position.y = position[1] + (1 - eased) * 0.5;
      }

      // Gentle floating - reduced amplitude for smoother motion
      const floatY = Math.sin(clock.elapsedTime * 1.2) * 0.03;
      groupRef.current.position.y = position[1] + floatY;
      
      // Very subtle rotation
      groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.05;
      
      // Smooth hover scale with easing
      const targetScale = hovered ? 1.08 : 1;
      const currentScale = groupRef.current.scale.x;
      const newScale = currentScale + (targetScale - currentScale) * 0.08;
      groupRef.current.scale.setScalar(newScale);
    }
  });

  if (!visible) {
    appearProgress.current = 0;
    return null;
  }

  return (
    <group 
      ref={groupRef} 
      position={position}
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Envelope body */}
      <mesh castShadow>
        <boxGeometry args={[0.6, 0.4, 0.05]} />
        <meshStandardMaterial color="#f5e6d3" roughness={0.7} />
      </mesh>

      {/* Envelope flap (triangular) */}
      <mesh position={[0, 0.15, 0.03]} rotation={[0.3, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={3}
            array={new Float32Array([
              -0.3, 0, 0,
              0.3, 0, 0,
              0, 0.2, 0
            ])}
            itemSize={3}
          />
        </bufferGeometry>
        <meshStandardMaterial color="#f0dcc4" side={THREE.DoubleSide} roughness={0.7} />
      </mesh>

      {/* Heart seal - subtle glow */}
      <mesh position={[0, 0.1, 0.04]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial 
          color="#ff4444" 
          emissive="#ff4444"
          emissiveIntensity={hovered ? 0.4 : 0.2}
          roughness={0.5}
        />
      </mesh>

      {/* Subtle shadow underneath instead of glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.22, 0]}>
        <circleGeometry args={[0.35, 16]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.15} />
      </mesh>
    </group>
  );
};

export default LetterEnvelope3D;
