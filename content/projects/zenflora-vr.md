---
title: Zenflora VR
slug: zenflora-vr
date: 2025-07-14
category: VR/Education
techStack: [Unity, Meta Quest 2, Blender]
color: "#10b981"
githubUrl: ""
demoUrl: ""
featured: true
---

## The problem

Botany education at the secondary level is almost entirely textbook-driven — students memorize diagrams but never develop spatial intuition for how plants grow, how pollination works at a flower's scale, or how ecosystems are structurally layered. Existing VR education apps tend to be passive (360° video) rather than interactive. Zenflora was built to let students *inhabit* plant environments and trigger growth processes themselves.

## My approach

I designed Zenflora around a "shrink ray" mechanic — the user is scaled down to 1cm height inside a garden scene, so the environment feels genuinely massive. Three interactive modules were built: a seed germination sequence (user waters soil, time-lapses to seedling, then full plant), a pollination mini-game (carry pollen between flowers using hand gestures), and an ecosystem layer explorer (toggle between soil, root, stem, canopy views).

## Technical highlights

- **Optimized 3D assets for mobile VR**: The Quest 2's Snapdragon XR2 has a hard ceiling on draw calls and polygon count. I modelled all plant assets in Blender targeting under 2,000 triangles per high-detail prop, using baked normal maps to preserve visual detail. The full garden scene runs at 72 FPS (Quest 2's target) with ~120 draw calls — achieved by merging static meshes and atlasing textures aggressively.
- **Particle-based growth simulation**: The germination sequence uses Unity's VFX Graph to drive a particle system that procedurally traces stem growth along a spline, spawning leaf geometry at attachment points via script. This was more flexible than a hand-keyed animation and let us parameterize growth speed for different plant species without re-animating.
- **Gaze + gesture locomotion**: Controller-free locomotion used a blended approach — gaze direction sets the movement heading, a pinch gesture activates movement, and a second pinch rotates the view. This was iterated heavily based on comfort testing with classmates; the original joystick-style locomotion caused noticeable simulator sickness within 90 seconds.

## Results

Demonstrated at two college tech fairs to approximately 80 students. Informal feedback consistently highlighted the scale shift as the most memorable moment. The pollination mini-game was universally the favourite module — the physical act of carrying pollen made the concept stick in a way no textbook diagram does. Ran stably at 72 FPS throughout both demos with no thermal throttling.

## Reflection

The content is too narrow — three modules for one ecosystem type. A proper product would need a modular content system where educators can configure which plant species and interactions appear, without a developer touching the codebase. I'd build that as a ScriptableObject-driven system in Unity where each "module" is a data asset. I'd also revisit the locomotion UX; gaze-based movement still felt slightly unnatural to first-time VR users and a comfort mode with teleportation would have been more accessible.
