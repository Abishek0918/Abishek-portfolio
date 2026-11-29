# Abishek S — Portfolio

A scroll-driven particle portfolio inspired by [remix.run](https://remix.run).
130,000 GPU particles morph between shapes as you scroll, one per section:

| Section  | Particle shape |
| -------- | -------------- |
| Intro    | Neural sphere with firing synapses |
| About    | DNA double helix |
| Projects | Neural network with travelling signals |
| Skills   | Ball-and-stick molecule (caffeine) |
| Journey  | Spiral galaxy |
| Contact  | Black hole — accretion disk, lensed halo, photon ring, star lensing |

## Stack
Next.js 14 · TypeScript · Tailwind · Three.js (custom shaders + bloom) · Markdown case studies.

## Run
```bash
npm install --legacy-peer-deps
npm run dev
```

## Where things live
- `src/lib/site.ts` — all landing-page copy (hero, about, skills, journey, contact, project code snippets)
- `content/projects/*.md` — case studies rendered at `/project/[slug]`
- `src/components/3d/particleShaders.ts` — every particle preset (GLSL)
- `src/components/3d/ParticleScene.tsx` — renderer, camera path, bloom, black-hole horizon
- `src/lib/landingScroll.ts` — scroll → morph mapping (ported from remix.run) and the brand colour cycle
- `src/components/landing/*` — page sections, wordmark, menu, section nav

Keyboard: ↓ / ↑ (or j / k) jump between sections. Respects `prefers-reduced-motion`.
