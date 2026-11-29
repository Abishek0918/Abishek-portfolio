"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";

interface ProjectOrbProps {
  position: [number, number, number];
  color: string;
  label: string;
  projectId: string;
  onSelect: (id: string) => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

function GLTFModel({ url, scale = 1.5 }: { url: string; scale?: number }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene.clone()} scale={scale} />;
}

export function ProjectOrb({
  position,
  color,
  label,
  projectId,
  onSelect,
  onPointerOver,
  onPointerOut,
}: ProjectOrbProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [hasModel, setHasModel] = useState(false);

  // Skill-highlight bridge
  const hoveredSkill = useStore((s) => s.hoveredSkill);
  const project = PROJECTS.find((p) => p.id === projectId);
  const isSkillHighlighted = useMemo(() => {
    if (!hoveredSkill || !project) return false;
    return project.techStack.some((t) =>
      t.toLowerCase().includes(hoveredSkill.toLowerCase())
    );
  }, [hoveredSkill, project]);

  useEffect(() => {
    fetch(`/models/${projectId}.glb`, { method: "HEAD" })
      .then((res) => {
        if (res.ok) setHasModel(true);
      })
      .catch(() => {});
  }, [projectId]);

  const hash = useMemo(() => {
    let h = 0;
    for (let i = 0; i < projectId.length; i++) {
      h = (Math.imul(31, h) + projectId.charCodeAt(i)) | 0;
    }
    return Math.abs(h) / 1000;
  }, [projectId]);

  useFrame((state) => {
    if (!meshRef.current) return;

    // Base float
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime + hash) * 0.08;

    // Scale: hover > skill-highlight > idle
    let targetScale = 1.0;
    if (hovered) targetScale = 1.15;
    else if (isSkillHighlighted) {
      // Pulse: oscillate between 1.0 and 1.2
      targetScale = 1.0 + Math.abs(Math.sin(state.clock.elapsedTime * 3)) * 0.2;
    }

    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  const isActive = hovered || isSkillHighlighted;

  return (
    <group ref={meshRef} position={position}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
          onPointerOver?.();
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
          onPointerOut?.();
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(projectId);
        }}
      >
        {hasModel ? (
          <GLTFModel url={`/models/${projectId}.glb`} scale={1.5} />
        ) : (
          <>
            <sphereGeometry args={[0.75, 32, 32]} />
            <meshStandardMaterial
              color={color}
              roughness={0.2}
              metalness={0.7}
              emissive={isActive ? color : "black"}
              emissiveIntensity={
                isSkillHighlighted && !hovered
                  ? 0.5
                  : hovered
                  ? 0.3
                  : 0
              }
            />
          </>
        )}
      </mesh>

      <Html distanceFactor={8} center position={[0, -1.2, 0]}>
        <div className="text-white text-[12px] whitespace-nowrap pointer-events-none opacity-80 font-medium tracking-wide">
          {label}
        </div>
      </Html>
    </group>
  );
}
