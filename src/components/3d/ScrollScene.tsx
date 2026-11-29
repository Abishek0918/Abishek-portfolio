"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { ParticleField } from "./ParticleField";
import { RoadScene } from "./RoadScene";
import { ProjectCard3D } from "./ProjectCard3D";
import { useStore } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";
import * as THREE from "three";
import { useScroll } from "framer-motion";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

function CameraController() {
  const { scrollYProgress } = useScroll();
  
  useFrame((state) => {
    const scroll = scrollYProgress.get();
    
    // Map scroll ranges to camera positions using lerp
    let targetZ = 9;
    let targetY = 0;
    let targetX = 0;
    
    if (scroll < 0.15) {
      // Hero: camera at [0, 0, 9]
      targetZ = 9;
      targetY = 0;
    } else if (scroll < 0.45) {
      // Project orbit: camera slowly circles the orb ring, zoom to z=6
      const progress = (scroll - 0.15) / 0.3; // 0 to 1
      const angle = progress * Math.PI * 0.5; // quarter turn
      targetX = Math.sin(angle) * 4;
      targetZ = Math.cos(angle) * 4 + 2;
    } else if (scroll < 0.65) {
      // About section: camera pulls back wide
      targetX = 4;
      targetZ = 12;
      targetY = 2;
    } else if (scroll < 0.80) {
      // Skills section: zoom slightly
      targetX = 4;
      targetZ = 10;
      targetY = 1;
    } else {
      // Road/Car interactive: camera descends to the road
      targetX = 0;
      targetZ = 6;
      targetY = -6;
    }

    state.camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.05);
    // Smoothly look toward road center when in road section
    const lookTarget = scroll > 0.80
      ? new THREE.Vector3(0, -8, 0)
      : new THREE.Vector3(0, 0, 0);
    state.camera.lookAt(lookTarget);
  });

  return null;
}

export function ScrollScene() {
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 9], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <Environment preset="city" />
          <ParticleField />
          <CameraController />
          
          <group>
            {PROJECTS.map((project, index) => {
              const angle = (index / PROJECTS.length) * Math.PI * 2;
              const x = Math.cos(angle) * 3.5;
              const baseY = Math.sin(angle * 0.3) * 0.5;
              const z = Math.sin(angle) * 3.5;

              return (
                <group 
                  key={project.id} 
                  position={[x, baseY, z]}
                  rotation={[0, angle + Math.PI / 2, 0]}
                >
                  <pointLight
                    color={project.color}
                    intensity={0.5}
                    distance={4}
                  />
                  <ProjectCard3D
                    projectId={project.id}
                    label={project.title}
                    color={project.color}
                    position={[0, 0, 0]}
                    onSelect={(id) => useStore.getState().setSelectedProject(id)}
                    onPointerOver={() => setHoveredProjectId(project.id)}
                    onPointerOut={() => setHoveredProjectId(null)}
                  />
                </group>
              );
            })}
          </group>

          {/* Phase 3: Road/Car section – lower in Y-world space */}
          <RoadScene position={[0, -8, 0]} />

          <EffectComposer>
            <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={1.5} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
