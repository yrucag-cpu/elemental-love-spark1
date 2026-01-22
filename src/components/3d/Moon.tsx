import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MoonProps {
  position?: [number, number, number];
}

const Moon = ({ position = [-8, 12, -20] }: MoonProps) => {
  const moonRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Subtle pulse animation
  useFrame(({ clock }) => {
    if (glowRef.current) {
      const scale = 1 + Math.sin(clock.elapsedTime * 0.5) * 0.05;
      glowRef.current.scale.setScalar(scale);
    }
  });

  const moonMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#fffde7',
  }), []);

  const glowMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#fffde7',
    transparent: true,
    opacity: 0.15,
  }), []);

  return (
    <group position={position}>
      {/* Moon core */}
      <mesh ref={moonRef} material={moonMaterial}>
        <sphereGeometry args={[2, 32, 32]} />
      </mesh>
      
      {/* Outer glow */}
      <mesh ref={glowRef} material={glowMaterial}>
        <sphereGeometry args={[3.5, 32, 32]} />
      </mesh>
      
      {/* Halo rings */}
      {[4, 5, 6].map((size, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size - 0.1, size, 64]} />
          <meshBasicMaterial 
            color="#fffde7" 
            transparent 
            opacity={0.05 - i * 0.015}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      
      {/* Moon light */}
      <pointLight color="#e3f2fd" intensity={0.8} distance={50} />
    </group>
  );
};

export default Moon;
