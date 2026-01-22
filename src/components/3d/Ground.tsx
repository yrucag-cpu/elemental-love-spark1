import { useRef } from 'react';
import * as THREE from 'three';

const Ground = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <mesh 
      ref={meshRef} 
      rotation={[-Math.PI / 2, 0, 0]} 
      position={[0, -0.5, 0]}
      receiveShadow
    >
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial 
        color="#1a3d1a" 
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  );
};

export default Ground;
