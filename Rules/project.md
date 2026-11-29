# Project: Abishek's 3D Immersive Portfolio

## Owner
Name: Abishek S
Role: Final-year B.Tech AI & Data Science, KGISL Institute of Technology
Contact: +91 96294 69933 | abis07008@gmail.com | github.com/Abishek0918

## Purpose
An immersive 3D portfolio site for recruiter outreach and placement applications.
Desktop: Next.js + React Three Fiber 3D gallery.
Phase 2 (weeks 5-6): WebXR support for Oculus Quest (hand tracking).

## Stack (do not deviate)
- Framework: Next.js 14 with TypeScript
- Styling: TailwindCSS
- 3D: React Three Fiber (@react-three/fiber), @react-three/drei
- Animations: Framer Motion
- State: Zustand
- Content: Markdown files in /content/projects/
- Deploy: Manual to Vercel via CLI

## Technical Skills
- **Languages**: Python, JavaScript, TypeScript, SQL, HTML5, CSS3, Java
- **Frontend**: React.js, Next.js 14, Tailwind CSS, Responsive UI, Framer Motion, State Management
- **Backend & APIs**: NestJS, Node.js, Express.js, Flask, FastAPI, REST APIs, Socket.io, JWT Auth, Role-Based Access Control
- **Databases & DevOps**: PostgreSQL, MySQL, Redis, Prisma ORM, Firebase, Docker, Multi-tenant Architecture
- **AI & Computer Vision**: LLM Prompt Engineering, OpenAI API, OpenCV, OCR, Object Detection, Ollama, License Plate Detection
- **Vibe Coding & AI-Assisted Dev**: LLM Prompt Engineering, Local AI Integration (Ollama), AI-Assisted Development Workflows, Rapid Prototyping
- **AR/VR & 3D**: Unity 3D, Oculus SDK, Blender, 3D Asset Integration, Motion Tracking
- **Tools**: Git, GitHub, Docker, SonarQube, Figma, Postman, VS Code, Bun

## Code conventions
- TypeScript strict mode
- Functional components only (no class components)
- Named exports for components
- All 3D logic isolated in /src/components/3d/
- Mobile fallback: if no WebGL support, show 2D card grid
- Performance target: 60fps desktop, no jank on hover/click

## Projects to feature (6 total)
1. CodeGuardAI - AI code security analysis (Flask, FastAPI, OpenAI, Ollama)
2. License Plate Detection - Real-time CV (OpenCV, YOLO, OCR)
3. Stroke Rehab VR - Medical VR (Unity, Oculus SDK, Firebase) — HACKATHON WIN
4. Zenflora VR - Educational VR (Unity, Meta Quest 2, Blender)
5. Selsoft HR Dashboard - Production backend (Next.js 14, NestJS, Prisma, PostgreSQL, Redis)
6. IPL Prediction System - Sports analytics (Python, ML, data viz)

## Achievements to highlight
- 1st Place - Hackfest 2025, M. Kumarasamy College of Engineering
- 1st Place - U&Me Hackathon, Coimbatore Institute of Technology | Microsoft Bangalore Office visit offer
- 3rd Place - Hackfest26, M. Kumarasamy College of Engineering
- Winning project displayed at Coddisia Healthcare Event
- 2nd Place - PyExpo, KGISL Institute of Technology
- 2nd Place - Line Following Bot, Kumaraguru College of Technology
- 1st Place - Rotaract Event, KPR Institute of Technology and Engineering
- AI Developer Intern at Selsoft Inc. (Stipend: ₹10,000/month, March-July 2026)
- Web Development Intern at Gateway Software Solutions (June-July 2025)

## Do not
- No heavy shaders or post-processing effects
- No auto-play audio
- No external API calls in production build (keep it static)
- No dark pattern UX