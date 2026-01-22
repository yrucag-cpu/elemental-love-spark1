import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PondProps {
  position?: [number, number, number];
}

const Pond = ({ position = [-4, -0.4, 2] }: PondProps) => {
  const waterRef = useRef<THREE.Mesh>(null);
  const rippleRef = useRef(0);
  const fishRef = useRef<THREE.Group>(null);
  const lilyPadRefs = useRef<THREE.Mesh[]>([]);

  // Animate water and elements
  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    
    if (waterRef.current) {
      const material = waterRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = 0.75 + Math.sin(time * 0.8) * 0.05;
      rippleRef.current = time;
    }

    // Animate fish
    if (fishRef.current) {
      fishRef.current.position.x = Math.sin(time * 0.5) * 1.2;
      fishRef.current.position.z = Math.cos(time * 0.5) * 0.8;
      fishRef.current.rotation.y = Math.atan2(
        Math.cos(time * 0.5) * 1.2,
        -Math.sin(time * 0.5) * 0.8
      );
    }

    // Animate lily pads - gentle bobbing
    lilyPadRefs.current.forEach((pad, i) => {
      if (pad) {
        pad.position.y = 0.04 + Math.sin(time * 0.5 + i * 1.5) * 0.01;
        pad.rotation.z = Math.sin(time * 0.3 + i) * 0.03;
      }
    });
  });

  const waterMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#0a3d5c',
    transparent: true,
    opacity: 0.8,
    metalness: 0.9,
    roughness: 0.05,
  }), []);

  // Ripple rings
  const ripples = useMemo(() => {
    return [0, 1, 2, 3].map((i) => ({
      delay: i * 1.5,
      scale: 0.3 + i * 0.25,
    }));
  }, []);

  // Lily pad positions
  const lilyPads = useMemo(() => [
    { x: -0.8, z: 0.5, scale: 0.4, hasFlower: true },
    { x: 0.6, z: -0.3, scale: 0.35, hasFlower: false },
    { x: -0.3, z: -0.7, scale: 0.3, hasFlower: false },
    { x: 1.0, z: 0.6, scale: 0.38, hasFlower: true },
  ], []);

  return (
    <group position={position}>
      {/* Pond depth gradient - darker center */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[2.4, 32]} />
        <meshStandardMaterial color="#051525" roughness={1} />
      </mesh>

      {/* Main water surface */}
      <mesh 
        ref={waterRef}
        rotation={[-Math.PI / 2, 0, 0]} 
        material={waterMaterial}
      >
        <circleGeometry args={[2.5, 32]} />
      </mesh>

      {/* Caustic light patterns */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[2.3, 32]} />
        <meshBasicMaterial 
          color="#4a9eff" 
          transparent 
          opacity={0.08}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Pond edge with moss */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[2.35, 2.7, 32]} />
        <meshStandardMaterial color="#1a3d2a" roughness={0.95} />
      </mesh>

      {/* Outer rocky edge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[2.6, 2.9, 32]} />
        <meshStandardMaterial color="#3d3d3d" roughness={1} />
      </mesh>
      
      {/* Animated ripples */}
      {ripples.map((ripple, i) => (
        <mesh 
          key={i} 
          rotation={[-Math.PI / 2, 0, 0]} 
          position={[
            Math.cos(rippleRef.current * 0.3 + ripple.delay) * 0.6, 
            0.03, 
            Math.sin(rippleRef.current * 0.3 + ripple.delay) * 0.6
          ]}
        >
          <ringGeometry args={[ripple.scale - 0.03, ripple.scale, 32]} />
          <meshBasicMaterial 
            color="#6ab8ff" 
            transparent 
            opacity={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Lily pads */}
      {lilyPads.map((pad, i) => (
        <group key={i} position={[pad.x, 0.04, pad.z]}>
          {/* Lily pad */}
          <mesh 
            ref={(el) => { if (el) lilyPadRefs.current[i] = el; }}
            rotation={[-Math.PI / 2, Math.random() * Math.PI, 0]}
          >
            <circleGeometry args={[pad.scale, 16]} />
            <meshStandardMaterial 
              color="#2d6a3a" 
              roughness={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
          
          {/* Notch in lily pad */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[pad.scale * 0.3, 0.001, 0]}>
            <circleGeometry args={[pad.scale * 0.3, 8]} />
            <meshBasicMaterial color="#0a3d5c" transparent opacity={0.8} />
          </mesh>

          {/* Flower on some lily pads */}
          {pad.hasFlower && (
            <group position={[0, 0.06, 0]}>
              {/* Petals */}
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <mesh 
                  key={j} 
                  position={[
                    Math.cos((j / 6) * Math.PI * 2) * 0.08,
                    0.02,
                    Math.sin((j / 6) * Math.PI * 2) * 0.08
                  ]}
                  rotation={[-0.3, (j / 6) * Math.PI * 2, 0]}
                >
                  <sphereGeometry args={[0.04, 8, 8, 0, Math.PI]} />
                  <meshStandardMaterial color="#ff9999" roughness={0.6} />
                </mesh>
              ))}
              {/* Center */}
              <mesh position={[0, 0.03, 0]}>
                <sphereGeometry args={[0.03, 8, 8]} />
                <meshStandardMaterial color="#ffdd00" roughness={0.7} />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* Swimming fish */}
      <group ref={fishRef} position={[0, 0.03, 0]}>
        {/* Fish body */}
        <mesh scale={[0.15, 0.06, 0.08]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#ff8844" roughness={0.5} />
        </mesh>
        {/* Fish tail */}
        <mesh position={[-0.12, 0, 0]} rotation={[0, 0, Math.PI / 4]} scale={[0.08, 0.06, 0.04]}>
          <coneGeometry args={[1, 1, 4]} />
          <meshStandardMaterial color="#ff6622" roughness={0.5} />
        </mesh>
      </group>
      
      {/* Moon reflection with shimmer */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.5, 0.04, -0.5]}>
        <circleGeometry args={[0.5, 16]} />
        <meshBasicMaterial color="#fffde7" transparent opacity={0.25} />
      </mesh>
      {/* Shimmer highlight */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.4, 0.045, -0.4]}>
        <circleGeometry args={[0.15, 8]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
      
      {/* Ambient water glow */}
      <pointLight color="#4a9eff" intensity={0.4} distance={6} position={[0, 0.5, 0]} />
    </group>
  );
};

export default Pond;
