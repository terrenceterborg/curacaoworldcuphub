"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  // Full screen quad rendering trick
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  
  // Smooth flowing wave movement
  float wave1 = sin(uv.x * 2.0 + uTime * 0.3) * 0.5 + 0.5;
  float wave2 = sin(uv.y * 3.0 - uTime * 0.2) * 0.5 + 0.5;
  float wave3 = sin((uv.x + uv.y) * 1.5 + uTime * 0.4) * 0.5 + 0.5;
  
  float combined = (wave1 + wave2 + wave3) / 3.0;
  
  // Deep blue tones matching Curaçao theme
  vec3 color1 = vec3(0.00, 0.10, 0.43); // Deep blue
  vec3 color2 = vec3(0.00, 0.24, 0.65); // Wave blue
  vec3 color3 = vec3(0.09, 0.32, 0.78); // Mid blue
  
  vec3 finalColor = mix(color1, mix(color2, color3, wave1), combined);
  
  // Slight glow in center (max opacity 0.12, fading to edges)
  float dist = distance(uv, vec2(0.5));
  float alpha = smoothstep(1.0, 0.0, dist) * 0.12; 
  
  gl_FragColor = vec4(finalColor, alpha);
}
`;

function WaveShader() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime * 0.5; // Very slow movement
    }
  });

  return (
    <mesh>
      {/* 2x2 plane matches clip space exactly when rendered without projection matrix */}
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
      />
    </mesh>
  );
}

export function ThreeBackground() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" }}>
      <Canvas
        dpr={[1, 1.5]} // Reduce resolution on mobile for performance
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }} // Opt for battery life
      >
        <WaveShader />
      </Canvas>
    </div>
  );
}