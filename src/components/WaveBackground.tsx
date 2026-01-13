"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Terrain() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (meshRef.current) {
      // Rotate slightly
      meshRef.current.rotation.z = time * 0.05;
      
      // Animate vertices to create a wave
      const geometry = meshRef.current.geometry;
      const positionAttribute = geometry.attributes.position;
      
      for (let i = 0; i < positionAttribute.count; i++) {
        const x = positionAttribute.getX(i);
        const y = positionAttribute.getY(i);
        
        // Wave calculation
        const z = 0.5 * Math.sin(x / 2 + time) + 0.5 * Math.cos(y / 2 + time);
        positionAttribute.setZ(i, z);
      }
      positionAttribute.needsUpdate = true;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -2, -5]}>
      <planeGeometry args={[30, 30, 40, 40]} />
      <meshStandardMaterial 
        color="#D926A9" /* Primary Color */
        wireframe 
        transparent 
        opacity={0.15} 
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function WaveBackground() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <fog attach="fog" args={["#050505", 2, 10]} />
        <ambientLight intensity={0.5} />
        <Terrain />
      </Canvas>
    </div>
  );
}