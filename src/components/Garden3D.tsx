import { Suspense, useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import SunsetSky from './3d/SunsetSky';
import Sun from './3d/Sun';
import Moon from './3d/Moon';
import Stars from './3d/Stars';
import Ground from './3d/Ground';
import Pond from './3d/Pond';
import Campfire from './3d/Campfire';
import AnimatedBush from './3d/AnimatedBush';
import LetterEnvelope3D from './3d/LetterEnvelope3D';
import CharacterSprite from './3d/CharacterSprite';
import Fireflies from './3d/Fireflies';
import Tree from './3d/Tree';
import HiddenObject from './3d/HiddenObject';
import emberImage from '@/assets/ember.png';
import wadeImage from '@/assets/wade.png';

interface Garden3DProps {
  onLetterClick: () => void;
  foundObjects: string[];
  onObjectFound: (id: string) => void;
  allObjectsFound: boolean;
  hintMode?: boolean;
}

// Camera controller for smooth zoom animation
const CameraController = ({ 
  isZooming, 
  targetPosition, 
  originalPosition,
  onZoomComplete 
}: { 
  isZooming: boolean; 
  targetPosition: THREE.Vector3;
  originalPosition: THREE.Vector3;
  onZoomComplete: () => void;
}) => {
  const { camera } = useThree();
  const progressRef = useRef(0);
  const hasCompletedRef = useRef(false);

  useFrame((_, delta) => {
    if (isZooming && !hasCompletedRef.current) {
      progressRef.current = Math.min(progressRef.current + delta * 1.2, 1);
      
      // Smooth easing
      const t = 1 - Math.pow(1 - progressRef.current, 3);
      
      camera.position.lerpVectors(originalPosition, targetPosition, t);
      camera.lookAt(0, 0.8, 3.2); // Look at letter position
      
      if (progressRef.current >= 1) {
        hasCompletedRef.current = true;
        onZoomComplete();
      }
    }
  });

  // Reset when not zooming
  useEffect(() => {
    if (!isZooming) {
      progressRef.current = 0;
      hasCompletedRef.current = false;
    }
  }, [isZooming]);

  return null;
};

const Garden3DScene = ({ onLetterClick, foundObjects, onObjectFound, allObjectsFound, hintMode = false }: Garden3DProps) => {
  const [letterVisible, setLetterVisible] = useState(false);
  const [bushRustling, setBushRustling] = useState(false);
  const [isZoomingToLetter, setIsZoomingToLetter] = useState(false);

  // Camera positions
  const originalCameraPos = useMemo(() => new THREE.Vector3(0, 2, 8), []);
  const zoomCameraPos = useMemo(() => new THREE.Vector3(0, 1.5, 5), []);

  const handleBushClick = useCallback(() => {
    if (!allObjectsFound) return; // Only allow bush click after all objects found
    
    setBushRustling(true);
    
    setTimeout(() => {
      setLetterVisible(true);
      setBushRustling(false);
    }, 600);
  }, [allObjectsFound]);

  const handleLetterClick = useCallback(() => {
    setIsZoomingToLetter(true);
  }, []);

  const handleZoomComplete = useCallback(() => {
    setTimeout(() => {
      onLetterClick();
      setIsZoomingToLetter(false);
    }, 300);
  }, [onLetterClick]);

  // Expanded bush positions (12 total)
  const bushPositions = useMemo(() => [
    { pos: [-3, -0.5, 3.5] as [number, number, number], scale: 0.8 },
    { pos: [-1.5, -0.5, 4] as [number, number, number], scale: 1 },
    { pos: [0, -0.5, 3.8] as [number, number, number], scale: 1.1, hasLetter: true },
    { pos: [1.5, -0.5, 4] as [number, number, number], scale: 0.9 },
    { pos: [3, -0.5, 3.5] as [number, number, number], scale: 0.85 },
    // More background bushes
    { pos: [-4, -0.5, 2] as [number, number, number], scale: 0.6 },
    { pos: [4, -0.5, 2] as [number, number, number], scale: 0.7 },
    { pos: [-5, -0.5, 0] as [number, number, number], scale: 0.55 },
    { pos: [5, -0.5, 0.5] as [number, number, number], scale: 0.65 },
    { pos: [-2.5, -0.5, 2.5] as [number, number, number], scale: 0.5 },
    { pos: [2.5, -0.5, 2.5] as [number, number, number], scale: 0.5 },
    { pos: [0, -0.5, 2] as [number, number, number], scale: 0.45 },
  ], []);

  // Expanded tree positions (10 total)
  const treePositions = useMemo(() => [
    { pos: [-5.5, 0, 0] as [number, number, number], scale: 1.2 },
    { pos: [5.5, 0, -0.5] as [number, number, number], scale: 1.0 },
    { pos: [-4, 0, -2] as [number, number, number], scale: 0.9 },
    { pos: [4.5, 0, -1.5] as [number, number, number], scale: 1.1 },
    { pos: [-6, 0, -3] as [number, number, number], scale: 0.8 },
    { pos: [6, 0, -2.5] as [number, number, number], scale: 0.85 },
    // New trees
    { pos: [-2, 0, -3] as [number, number, number], scale: 0.7 },
    { pos: [2, 0, -2.5] as [number, number, number], scale: 0.75 },
    { pos: [0, 0, -4] as [number, number, number], scale: 0.9 },
    { pos: [-7, 0, 1] as [number, number, number], scale: 0.6 },
  ], []);

  // Hidden objects configuration
  const hiddenObjects = useMemo(() => [
    { id: 'fire-flower', type: 'fire-flower' as const, position: [-4.5, 0.3, -1] as [number, number, number] },
    { id: 'water-droplet', type: 'water-droplet' as const, position: [-3.5, 0.5, 1.5] as [number, number, number] },
    { id: 'heart-crystal', type: 'heart-crystal' as const, position: [4, 0.4, 0] as [number, number, number] },
    { id: 'star', type: 'star' as const, position: [0.5, 2.5, -2] as [number, number, number] },
  ], []);

  return (
    <>
      {/* Camera with zoom controller */}
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={60} />
      <CameraController 
        isZooming={isZoomingToLetter}
        targetPosition={zoomCameraPos}
        originalPosition={originalCameraPos}
        onZoomComplete={handleZoomComplete}
      />
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate={!isZoomingToLetter}
        autoRotateSpeed={0.3}
        enabled={!isZoomingToLetter}
      />

      {/* Sunset Sky Environment */}
      <SunsetSky />
      <Sun position={[12, 6, -18]} />
      <Moon position={[-10, 10, -20]} />
      <Stars count={80} />
      
      {/* Fireflies */}
      <Fireflies count={30} />

      {/* Lighting - brighter for sunset */}
      <ambientLight intensity={0.4} color="#ffcc99" />
      <directionalLight 
        position={[10, 8, -5]} 
        intensity={0.5} 
        color="#ffaa66"
        castShadow
      />
      
      {/* Ground */}
      <Ground />
      
      {/* Pond */}
      <Pond position={[-4, -0.4, 1]} />
      
      {/* Campfire */}
      <Campfire position={[3.5, -0.3, 1]} />

      {/* Trees */}
      {treePositions.map((tree, i) => (
        <Tree key={i} position={tree.pos} scale={tree.scale} />
      ))}

      {/* Bushes */}
      {bushPositions.map((bush, i) => (
        <AnimatedBush
          key={i}
          position={bush.pos}
          scale={bush.scale}
          hasLetter={bush.hasLetter && allObjectsFound}
          isRustling={bush.hasLetter && bushRustling}
          onClick={bush.hasLetter ? handleBushClick : undefined}
        />
      ))}

      {/* Hidden Objects */}
      {hiddenObjects.map((obj) => (
        <HiddenObject
          key={obj.id}
          id={obj.id}
          type={obj.type}
          position={obj.position}
          found={foundObjects.includes(obj.id)}
          onClick={() => onObjectFound(obj.id)}
          hintMode={hintMode && !foundObjects.includes(obj.id)}
        />
      ))}

      {/* Letter */}
      <LetterEnvelope3D 
        visible={letterVisible}
        position={[0, 0.8, 3.2]}
        onClick={handleLetterClick}
      />

      {/* Characters */}
      <CharacterSprite 
        imagePath={emberImage}
        position={[-1.5, 0.5, 1.5]}
        scale={1.2}
        glowColor="#ff6b35"
      />
      <CharacterSprite 
        imagePath={wadeImage}
        position={[1.5, 0.5, 1.5]}
        scale={1.2}
        glowColor="#4da6ff"
      />
    </>
  );
};

const Garden3D = ({ onLetterClick, foundObjects, onObjectFound, allObjectsFound, hintMode = false }: Garden3DProps) => {
  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ 
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'linear-gradient(to bottom, #2d1f3d 0%, #ff7b54 100%)' }}
      >
        <Suspense fallback={null}>
          <Garden3DScene 
            onLetterClick={onLetterClick} 
            foundObjects={foundObjects}
            onObjectFound={onObjectFound}
            allObjectsFound={allObjectsFound}
            hintMode={hintMode}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Garden3D;