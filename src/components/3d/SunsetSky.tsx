import { useMemo } from 'react';
import * as THREE from 'three';

const SunsetSky = () => {
  // Create sunset gradient sky dome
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
        
        // Sunset colors from horizon to top
        vec3 horizonLow = vec3(0.95, 0.4, 0.2);   // Deep orange at horizon
        vec3 horizonMid = vec3(0.95, 0.55, 0.35); // Warm orange-pink
        vec3 midSky = vec3(0.7, 0.3, 0.5);        // Pink-purple
        vec3 upperSky = vec3(0.3, 0.2, 0.5);      // Purple
        vec3 topSky = vec3(0.1, 0.1, 0.3);        // Deep blue-purple (for stars)
        
        vec3 color;
        if (h < 0.0) {
          // Below horizon - reflection glow
          color = mix(vec3(0.1, 0.05, 0.1), horizonLow, max(0.0, h + 0.5));
        } else if (h < 0.15) {
          color = mix(horizonLow, horizonMid, h / 0.15);
        } else if (h < 0.35) {
          color = mix(horizonMid, midSky, (h - 0.15) / 0.2);
        } else if (h < 0.6) {
          color = mix(midSky, upperSky, (h - 0.35) / 0.25);
        } else {
          color = mix(upperSky, topSky, (h - 0.6) / 0.4);
        }
        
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

export default SunsetSky;