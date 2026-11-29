"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Html } from "@react-three/drei";
import { ParticleField } from "./ParticleField";
import { ProjectOrb } from "./ProjectOrb";
import { useStore } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";
import { useCameraAnimation } from "@/lib/useCameraAnimation";
import { useSpring, a } from "@react-spring/three";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

function LoadingSpinner() {
  return (
    <Html center>
      <div className="text-teal-400 animate-pulse text-sm font-mono whitespace-nowrap">
        Loading 3D Engine...
      </div>
    </Html>
  );
}

function SceneController() {
  const selectedProjectId = useStore((state) => state.selectedProjectId);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  
  const cameraRef = useRef<THREE.PerspectiveCamera>(null!);
  const controlsRef = useRef<OrbitControlsImpl>(null!);

  useCameraAnimation(cameraRef, controlsRef, selectedProjectId, hoveredProjectId);

  // Intro animation: stagger up from y = -3 to final position
  const springs = PROJECTS.map((_, i) => 
    useSpring({
      from: { yOffset: -3 },
      to: { yOffset: 0 },
      delay: i * 150,
      config: { mass: 1, tension: 170, friction: 26 }
    })
  );

  return (
    <>
      <perspectiveCamera ref={cameraRef as any} position={[0, 0, 9]} fov={50} />
      <OrbitControls
        ref={controlsRef}
        enableDamping
        enablePan={false}
        minDistance={5}
        maxDistance={13}
        autoRotate={false}
      />
      
      <group>
        {PROJECTS.map((project, index) => {
          const angle = (index / PROJECTS.length) * Math.PI * 2;
          const x = Math.cos(angle) * 3.5;
          const baseY = Math.sin(angle * 0.3) * 0.5;
          const z = Math.sin(angle) * 3.5;

          return (
            <a.group 
              key={project.id} 
              position-y={springs[index].yOffset.to((y: number) => baseY + y)}
              position-x={x}
              position-z={z}
            >
              <pointLight
                color={project.color}
                intensity={0.5}
                distance={4}
              />
              <ProjectOrb
                projectId={project.id}
                label={project.title}
                color={project.color}
                position={[0, 0, 0]} // Position handled by parent a.group
                onSelect={(id) => useStore.getState().setSelectedProject(id)}
                onPointerOver={() => setHoveredProjectId(project.id)}
                onPointerOut={() => setHoveredProjectId(null)}
              />
            </a.group>
          );
        })}
      </group>
    </>
  );
}

export function GalleryScene() {
  return (
    <div className="w-full h-full bg-[#0f0f0f]">
      <Canvas>
        <Suspense fallback={<LoadingSpinner />}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <Environment preset="city" />
          <ParticleField />
          <SceneController />
        </Suspense>
      </Canvas>
    </div>
  );
}
