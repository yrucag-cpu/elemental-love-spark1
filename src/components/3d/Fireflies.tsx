import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FirefliesProps {
  count?: number;
}

const Fireflies = ({ count = 25 }: FirefliesProps) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  // Pre-calculate firefly data
  const firefliesData = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 10,
        Math.random() * 2 + 0.5,
        (Math.random() - 0.5) * 8 + 2
      ),
      speed: 0.3 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      glowPhase: Math.random() * Math.PI * 2,
      amplitude: 0.3 + Math.random() * 0.5,
    }));
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colors = useMemo(() => new Float32Array(count * 3), [count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    
    const time = clock.getElapsedTime();
    
    firefliesData.forEach((firefly, i) => {
      // Wandering movement
      const x = firefly.position.x + Math.sin(time * firefly.speed + firefly.phase) * firefly.amplitude;
      const y = firefly.position.y + Math.sin(time * firefly.speed * 0.7 + firefly.phase) * 0.3;
      const z = firefly.position.z + Math.cos(time * firefly.speed * 0.5 + firefly.phase) * firefly.amplitude;
      
      dummy.position.set(x, y, z);
      
      // Pulsing glow size
      const glowIntensity = (Math.sin(time * 2 + firefly.glowPhase) + 1) * 0.5;
      const scale = 0.03 + glowIntensity * 0.04;
      dummy.scale.setScalar(scale);
      
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
      
      // Update colors for glow effect
      const colorIntensity = 0.5 + glowIntensity * 0.5;
      colors[i * 3] = 0.9 * colorIntensity;     // R - yellow-green
      colors[i * 3 + 1] = 1.0 * colorIntensity; // G
      colors[i * 3 + 2] = 0.3 * colorIntensity; // B
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial 
        color="#adff2f" 
        transparent 
        opacity={0.9}
        toneMapped={false}
      />
    </instancedMesh>
  );
};

export default Fireflies;