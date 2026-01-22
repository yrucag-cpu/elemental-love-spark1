import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StarsProps {
  count?: number;
}

const Stars = ({ count = 200 }: StarsProps) => {
  const pointsRef = useRef<THREE.Points>(null);
  const twinkleRef = useRef<Float32Array>(new Float32Array(count));

  // Generate star positions
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.5; // Upper hemisphere only
      const radius = 30 + Math.random() * 20;
      
      pos[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
      pos[i * 3 + 1] = Math.cos(phi) * radius + 5; // Offset up
      pos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
      
      // Random twinkle phase
      twinkleRef.current[i] = Math.random() * Math.PI * 2;
    }
    return pos;
  }, [count]);

  // Generate star sizes
  const sizes = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = 0.5 + Math.random() * 1.5;
    }
    return s;
  }, [count]);

  // Twinkle animation
  useFrame(({ clock }) => {
    if (pointsRef.current) {
      const geometry = pointsRef.current.geometry;
      const sizeAttr = geometry.getAttribute('size') as THREE.BufferAttribute;
      
      for (let i = 0; i < count; i++) {
        const phase = twinkleRef.current[i];
        const twinkle = 0.7 + Math.sin(clock.elapsedTime * 2 + phase) * 0.3;
        sizeAttr.setX(i, sizes[i] * twinkle);
      }
      sizeAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={1}
        sizeAttenuation
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default Stars;
