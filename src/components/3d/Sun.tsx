import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SunProps {
  position?: [number, number, number];
}

const Sun = ({ position = [10, 8, -15] }: SunProps) => {
  const sunRef = useRef<THREE.Mesh>(null);
  const raysRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (raysRef.current) {
      raysRef.current.rotation.z = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Sun core - warm orange */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial 
          color="#ff9a44" 
          toneMapped={false}
        />
      </mesh>
      
      {/* Sun glow layers */}
      <mesh>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial 
          color="#ffcc66" 
          transparent 
          opacity={0.4}
          toneMapped={false}
        />
      </mesh>
      
      <mesh>
        <sphereGeometry args={[4, 32, 32]} />
        <meshBasicMaterial 
          color="#ffdd88" 
          transparent 
          opacity={0.2}
          toneMapped={false}
        />
      </mesh>
      
      {/* Sun rays - simple ring */}
      <mesh ref={raysRef} rotation={[0, 0, 0]}>
        <ringGeometry args={[4.5, 6, 16]} />
        <meshBasicMaterial 
          color="#ffaa55" 
          transparent 
          opacity={0.15}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
      
      {/* Directional light from sun */}
      <directionalLight
        color="#ffcc88"
        intensity={0.6}
        position={[0, 0, 5]}
      />
    </group>
  );
};

export default Sun;