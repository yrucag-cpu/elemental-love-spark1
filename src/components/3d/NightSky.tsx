import { useMemo } from 'react';
import * as THREE from 'three';

const NightSky = () => {
  // Create gradient sky dome
  const skyMaterial = useMemo(() => {
    const vertexShader = `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition).y;
        vec3 bottomColor = vec3(0.05, 0.05, 0.15); // Deep blue-black
        vec3 topColor = vec3(0.1, 0.05, 0.2); // Dark purple
        vec3 color = mix(bottomColor, topColor, max(0.0, h));
        gl_FragColor = vec4(color, 1.0);
      }
    `;

    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      side: THREE.BackSide,
    });
  }, []);

  return (
    <mesh material={skyMaterial}>
      <sphereGeometry args={[60, 32, 32]} />
    </mesh>
  );
};

export default NightSky;
