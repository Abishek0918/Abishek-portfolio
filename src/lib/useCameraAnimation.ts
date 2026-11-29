import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RefObject, useEffect, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { PROJECTS } from "./projects";

const BASE_CAMERA_POS = new THREE.Vector3(0, 0, 9);
const BASE_CONTROLS_TARGET = new THREE.Vector3(0, 0, 0);

function getOrbPosition(projectId: string | null) {
  if (!projectId) return null;
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  if (index === -1) return null;
  const angle = (index / PROJECTS.length) * Math.PI * 2;
  return new THREE.Vector3(
    Math.cos(angle) * 3.5,
    Math.sin(angle * 0.3) * 0.5,
    Math.sin(angle) * 3.5
  );
}

export function useCameraAnimation(
  cameraRef: RefObject<THREE.PerspectiveCamera>,
  controlsRef: RefObject<OrbitControlsImpl>,
  selectedProjectId: string | null,
  hoveredProjectId: string | null
) {
  const lastInteractionTime = useRef(Date.now());
  const currentAngle = useRef(0);

  // Track user interaction with controls
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const onInteract = () => {
      lastInteractionTime.current = Date.now();
    };
    controls.addEventListener("start", onInteract);
    controls.addEventListener("change", onInteract);
    return () => {
      controls.removeEventListener("start", onInteract);
      controls.removeEventListener("change", onInteract);
    };
  }, [controlsRef]);

  // When selected project changes, update interaction time so it doesn't auto-rotate immediately
  useEffect(() => {
    lastInteractionTime.current = Date.now();
  }, [selectedProjectId]);

  useFrame((state, delta) => {
    if (!cameraRef.current || !controlsRef.current) return;

    const camera = cameraRef.current;
    const controls = controlsRef.current;

    const timeSinceInteraction = Date.now() - lastInteractionTime.current;

    if (selectedProjectId) {
      // 2. On project select
      const targetPos = getOrbPosition(selectedProjectId);
      if (targetPos) {
        // Camera position lerps 15% closer to orb
        const direction = new THREE.Vector3().subVectors(targetPos, camera.position).normalize();
        const distance = camera.position.distanceTo(targetPos);
        const idealDistance = 3.0; // Distance to keep from the orb
        
        // Calculate the ideal camera position
        const idealCamPos = targetPos.clone().add(
          new THREE.Vector3(targetPos.x, 0, targetPos.z).normalize().multiplyScalar(idealDistance)
        );
        // Slightly elevate the camera for a better view
        idealCamPos.y += 0.5;

        camera.position.lerp(idealCamPos, 0.05);
        controls.target.lerp(targetPos, 0.05);
      }
    } else if (hoveredProjectId) {
      // 5. Hover preview
      const targetPos = getOrbPosition(hoveredProjectId);
      if (targetPos) {
        // Camera zooms 0.4 units towards hovered orb
        const direction = new THREE.Vector3().subVectors(targetPos, camera.position).normalize();
        const idealCamPos = BASE_CAMERA_POS.clone().add(direction.multiplyScalar(0.4));
        camera.position.lerp(idealCamPos, 0.03);
        controls.target.lerp(BASE_CONTROLS_TARGET, 0.03);
      }
    } else {
      // Return to base position
      camera.position.lerp(BASE_CAMERA_POS, Math.min(delta * 2, 0.05)); // smooth over ~0.8s
      controls.target.lerp(BASE_CONTROLS_TARGET, Math.min(delta * 2, 0.05));

      // 1. Idle auto-orbit
      if (timeSinceInteraction > 3000) {
        const radius = Math.hypot(camera.position.x, camera.position.z);
        // Compute current angle based on position to avoid snapping
        const angle = Math.atan2(camera.position.z, camera.position.x);
        const nextAngle = angle + 0.002;
        
        camera.position.x = Math.cos(nextAngle) * radius;
        camera.position.z = Math.sin(nextAngle) * radius;
      }
    }
    
    // Always update controls
    controls.update();
  });
}
