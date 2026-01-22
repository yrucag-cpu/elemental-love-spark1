import { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

interface CharacterSpriteProps {
  imagePath: string;
  position?: [number, number, number];
  scale?: number;
  glowColor?: string;
}

const CharacterSprite = ({ 
  imagePath, 
  position = [0, 0, 0],
  scale = 1,
  glowColor = '#ff6b35'
}: CharacterSpriteProps) => {
  const spriteRef = useRef<THREE.Sprite>(null);
  const glowRef = useRef<THREE.PointLight>(null);
  
  // Load texture
  const texture = useLoader(THREE.TextureLoader, imagePath);

  const spriteMaterial = useMemo(() => {
    return new THREE.SpriteMaterial({ 
      map: texture,
      transparent: true,
    });
  }, [texture]);

  // Subtle animation
  useFrame(({ clock }) => {
    if (spriteRef.current) {
      // Gentle bob
      spriteRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 2) * 0.02;
    }
    if (glowRef.current) {
      // Pulsing glow
      glowRef.current.intensity = 0.8 + Math.sin(clock.elapsedTime * 3) * 0.2;
    }
  });

  return (
    <group position={position}>
      {/* Character sprite */}
      <sprite 
        ref={spriteRef} 
        material={spriteMaterial}
        scale={[scale, scale, 1]}
      />
      
      {/* Character glow */}
      <pointLight 
        ref={glowRef}
        color={glowColor}
        intensity={0.8}
        distance={4}
        position={[0, 0, 0.5]}
      />
    </group>
  );
};

export default CharacterSprite;
