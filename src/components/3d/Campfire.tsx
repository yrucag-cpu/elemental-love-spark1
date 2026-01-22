import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CampfireProps {
  position?: [number, number, number];
}

interface FlameParticle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  size: number;
}

const Campfire = ({ position = [3, -0.3, 1.5] }: CampfireProps) => {
  const flameRef = useRef<THREE.Points>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const particlesRef = useRef<FlameParticle[]>([]);

  // Initialize particles
  const particleCount = 30;
  const positions = useMemo(() => new Float32Array(particleCount * 3), []);
  const colors = useMemo(() => new Float32Array(particleCount * 3), []);
  const sizes = useMemo(() => new Float32Array(particleCount), []);

  // Initialize particle data
  useMemo(() => {
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 0.3,
          Math.random() * 0.5,
          (Math.random() - 0.5) * 0.3
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          0.02 + Math.random() * 0.03,
          (Math.random() - 0.5) * 0.02
        ),
        life: Math.random(),
        maxLife: 0.5 + Math.random() * 0.5,
        size: 0.1 + Math.random() * 0.2,
      });
    }
  }, []);

  // Animate flames
  useFrame(({ clock }) => {
    if (flameRef.current && lightRef.current) {
      const geometry = flameRef.current.geometry;
      const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
      const colorAttr = geometry.getAttribute('color') as THREE.BufferAttribute;
      const sizeAttr = geometry.getAttribute('size') as THREE.BufferAttribute;

      particlesRef.current.forEach((particle, i) => {
        // Update particle
        particle.life += 0.016;
        particle.position.add(particle.velocity);
        particle.position.x += Math.sin(clock.elapsedTime * 10 + i) * 0.002;

        // Reset when life expires
        if (particle.life > particle.maxLife) {
          particle.position.set(
            (Math.random() - 0.5) * 0.3,
            0,
            (Math.random() - 0.5) * 0.3
          );
          particle.life = 0;
        }

        // Update buffer
        posAttr.setXYZ(i, particle.position.x, particle.position.y, particle.position.z);
        
        // Color gradient: orange -> yellow -> white based on life
        const t = particle.life / particle.maxLife;
        const r = 1;
        const g = 0.3 + t * 0.5;
        const b = t * 0.3;
        colorAttr.setXYZ(i, r, g, b);
        
        // Size decreases with life
        sizeAttr.setX(i, particle.size * (1 - t * 0.5));
      });

      posAttr.needsUpdate = true;
      colorAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;

      // Flickering light
      lightRef.current.intensity = 1.5 + Math.sin(clock.elapsedTime * 15) * 0.3;
    }
  });

  return (
    <group position={position}>
      {/* Logs */}
      <mesh rotation={[0, Math.PI / 4, Math.PI / 6]} position={[0.1, 0.05, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 0.5, 8]} />
        <meshStandardMaterial color="#3d2817" roughness={0.9} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 4, Math.PI / 6]} position={[-0.1, 0.05, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 0.5, 8]} />
        <meshStandardMaterial color="#4a3020" roughness={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0.1]}>
        <cylinderGeometry args={[0.04, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#2d1f12" roughness={0.9} />
      </mesh>

      {/* Stone ring */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 0.35;
        return (
          <mesh 
            key={i}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
          >
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color="#555555" roughness={0.8} />
          </mesh>
        );
      })}

      {/* Flame particles */}
      <points ref={flameRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particleCount}
            array={colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={particleCount}
            array={sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.2}
          sizeAttenuation
          transparent
          opacity={0.9}
          vertexColors
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Core glow */}
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#ff6b35" transparent opacity={0.5} />
      </mesh>

      {/* Firelight */}
      <pointLight 
        ref={lightRef}
        color="#ff6b35" 
        intensity={1.5} 
        distance={8}
        decay={2}
        position={[0, 0.3, 0]}
        castShadow
      />
    </group>
  );
};

export default Campfire;
