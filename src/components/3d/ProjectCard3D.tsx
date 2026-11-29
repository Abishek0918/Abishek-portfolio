"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";

interface ProjectCard3DProps {
  position: [number, number, number];
  color: string;
  label: string;
  projectId: string;
  onSelect: (id: string) => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

export function ProjectCard3D({
  position,
  color,
  label,
  projectId,
  onSelect,
  onPointerOver,
  onPointerOut,
}: ProjectCard3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const targetRotation = useRef(new THREE.Vector2(0, 0));

  // Skill-highlight bridge
  const hoveredSkill = useStore((s) => s.hoveredSkill);
  const project = PROJECTS.find((p) => p.id === projectId);
  const isSkillHighlighted = useMemo(() => {
    if (!hoveredSkill || !project) return false;
    return project.techStack.some((t) =>
      t.toLowerCase().includes(hoveredSkill.toLowerCase())
    );
  }, [hoveredSkill, project]);

  const hash = useMemo(() => {
    let h = 0;
    for (let i = 0; i < projectId.length; i++) {
      h = (Math.imul(31, h) + projectId.charCodeAt(i)) | 0;
    }
    return Math.abs(h) / 1000;
  }, [projectId]);

  useFrame((state) => {
    if (!groupRef.current) return;

    // Base float
    groupRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime + hash) * 0.1;

    // Scale: hover > skill-highlight > idle
    let targetScale = 1.0;
    if (hovered) targetScale = 1.1;
    else if (isSkillHighlighted) {
      targetScale = 1.0 + Math.abs(Math.sin(state.clock.elapsedTime * 3)) * 0.05;
    }

    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );

    // Tilt logic
    if (hovered) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotation.current.y, 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation.current.x, 0.1);
    } else {
      // Return to facing forward
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.1);
    }
  });

  const isActive = hovered || isSkillHighlighted;

  return (
    <group 
      ref={groupRef} 
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
        onPointerOver?.();
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
        targetRotation.current.set(0, 0);
        onPointerOut?.();
      }}
      onPointerMove={(e) => {
        e.stopPropagation();
        if (hovered && groupRef.current) {
          const localPoint = groupRef.current.worldToLocal(e.point.clone());
          const rx = (localPoint.x / 1.25) * 0.25;
          const ry = (localPoint.y / 1.75) * -0.25;
          targetRotation.current.set(rx, ry);
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(projectId);
      }}
    >
      <RoundedBox args={[2.5, 3.5, 0.1]} radius={0.1} smoothness={4}>
        <meshStandardMaterial 
          color={isActive ? "#1a1a1a" : "#0d0d0d"} 
          metalness={0.9}
          roughness={0.1}
          emissive={color}
          emissiveIntensity={isActive ? 0.3 : 0.05}
        />
      </RoundedBox>
      
      {/* Accent Bar on the left */}
      <mesh position={[-1.2, 0, 0.06]}>
        <boxGeometry args={[0.04, 3.3, 0.02]} />
        <meshBasicMaterial color={color} />
      </mesh>

      <Text
        position={[0, 0.2, 0.06]}
        fontSize={0.24}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.1}
        textAlign="center"
        font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mQoQDjQSkGpu8pnHXFAA_i.woff"
      >
        {label}
      </Text>
      
      {/* Category Pill */}
      <Text
        position={[0, -0.6, 0.06]}
        fontSize={0.12}
        color="rgba(255,255,255,0.5)"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
      >
        {project?.category?.toUpperCase()}
      </Text>
    </group>
  );
}
