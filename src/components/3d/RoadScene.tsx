"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Grid } from "@react-three/drei";

export function RoadScene({ position = [0, -2.5, 0] }: { position?: [number, number, number] }) {
  const carRef = useRef<THREE.Group>(null);
  const gridGroupRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    // Move the car left/right based on pointer (mouse x)
    if (carRef.current) {
      const targetX = state.pointer.x * 3.5; 
      carRef.current.position.x = THREE.MathUtils.lerp(
        carRef.current.position.x, 
        targetX, 
        0.1
      );
      // Tilt when turning
      carRef.current.rotation.z = THREE.MathUtils.lerp(
        carRef.current.rotation.z, 
        -state.pointer.x * 0.3, 
        0.1
      );
    }

    // Animate grid moving toward the camera (along +Z)
    if (gridGroupRef.current) {
      // Speed of road
      gridGroupRef.current.position.z += 5 * delta;
      // Reset position to create infinite looping effect (sectionSize is 2)
      if (gridGroupRef.current.position.z > 2) {
        gridGroupRef.current.position.z %= 2;
      }
    }
  });

  return (
    <group position={position}>
      {/* Infinite Grid wrapper for animation */}
      <group ref={gridGroupRef} position={[0, -0.5, 0]}>
        <Grid 
          args={[30, 30]} 
          cellColor="#14b8a6" 
          sectionColor="#5eead4"
          sectionSize={2}
          cellSize={0.5}
          fadeDistance={15}
          fadeStrength={1}
        />
      </group>
      
      {/* Stylized Cyber-Car */}
      <group ref={carRef} position={[0, -0.3, 2]}>
        {/* Car body */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.8, 0.3, 1.5]} />
          <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Car cabin */}
        <mesh position={[0, 0.25, -0.1]} castShadow>
          <boxGeometry args={[0.6, 0.25, 0.8]} />
          <meshStandardMaterial color="#111827" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Taillights */}
        <mesh position={[-0.3, 0, 0.76]}>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2.5} />
        </mesh>
        <mesh position={[0.3, 0, 0.76]}>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2.5} />
        </mesh>
        {/* Headlights (glow pointing forward) */}
        <pointLight position={[-0.3, 0, -0.8]} color="#ffffff" intensity={1} distance={5} />
        <pointLight position={[0.3, 0, -0.8]} color="#ffffff" intensity={1} distance={5} />
      </group>
    </group>
  );
}
