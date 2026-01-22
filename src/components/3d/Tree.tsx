import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TreeProps {
  position?: [number, number, number];
  scale?: number;
}

const Tree = ({ position = [0, 0, 0], scale = 1 }: TreeProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const swayOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  // Subtle sway animation
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const sway = Math.sin(clock.elapsedTime * 0.5 + swayOffset) * 0.02;
      groupRef.current.rotation.z = sway;
    }
  });

  const trunkColor = useMemo(() => '#5d3a1a', []);
  const foliageColors = useMemo(() => ['#2d5a3a', '#3d6a4a', '#4d7a5a'], []);

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.25, 1.2, 8]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>

      {/* Foliage layers - stacked cones */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[0.9, 1.2, 8]} />
        <meshStandardMaterial color={foliageColors[0]} roughness={0.8} />
      </mesh>
      
      <mesh position={[0, 2.1, 0]} castShadow>
        <coneGeometry args={[0.7, 1, 8]} />
        <meshStandardMaterial color={foliageColors[1]} roughness={0.8} />
      </mesh>
      
      <mesh position={[0, 2.6, 0]} castShadow>
        <coneGeometry args={[0.5, 0.8, 8]} />
        <meshStandardMaterial color={foliageColors[2]} roughness={0.8} />
      </mesh>
    </group>
  );
};

export default Tree;
