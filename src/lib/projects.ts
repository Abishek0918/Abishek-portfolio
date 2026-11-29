export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  techStack: string[];
  color: string;
  modelPath: string;
  githubUrl?: string;
  demoUrl?: string;
  category: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "CodeGuardAI",
    slug: "codeguardai",
    shortDesc: "AI code security analysis",
    fullDesc: "An advanced AI-driven code analysis tool designed to identify vulnerabilities and security flaws in real-time. It integrates seamlessly with development environments to provide actionable remediation steps.",
    features: [
      "Engineered a scalable FastAPI backend handling concurrent security scans",
      "Integrated OpenAI and Ollama for intelligent context-aware vulnerability detection",
      "Implemented a custom static analysis pipeline to pre-filter code smells"
    ],
    techStack: ["Flask", "FastAPI", "OpenAI", "Ollama"],
    color: "#3b82f6", // Blue
    modelPath: "/models/codeai.glb",
    category: "AI/Security",
    featured: true,
  },
  {
    id: "2",
    title: "License Plate Detection",
    slug: "license-plate-detection",
    shortDesc: "Real-time CV for license plate recognition",
    fullDesc: "A high-performance computer vision system capable of extracting license plate numbers from live video feeds. Optimized for varying lighting conditions and camera angles.",
    features: [
      "Trained a custom YOLO object detection model for license plate localization",
      "Optimized OpenCV image preprocessing pipeline for improved OCR accuracy",
      "Achieved 30+ FPS processing speed on edge devices using TensorRT"
    ],
    techStack: ["OpenCV", "YOLO", "OCR"],
    color: "#f59e0b", // Amber
    modelPath: "/models/lpd.glb",
    category: "Computer Vision",
    featured: true,
  },
  {
    id: "3",
    title: "Stroke Rehab VR",
    slug: "stroke-rehab-vr",
    shortDesc: "Medical VR for stroke rehabilitation — HACKATHON WIN",
    fullDesc: "A virtual reality application designed to assist stroke patients with motor skill recovery. Gamified exercises help track progress and improve patient engagement during physical therapy.",
    features: [
      "Developed immersive hand-tracking interactions using Oculus SDK",
      "Built real-time telemetry syncing with Firebase for doctor monitoring",
      "Designed specialized physics-based tasks tailored to motor limitations"
    ],
    techStack: ["Unity", "Oculus SDK", "Firebase"],
    color: "#ef4444", // Red
    modelPath: "/models/vr-rehab.glb",
    category: "VR/Medical",
    featured: true,
  },
  {
    id: "4",
    title: "Zenflora VR",
    slug: "zenflora-vr",
    shortDesc: "Educational VR experience",
    fullDesc: "An interactive educational VR environment focused on botanical exploration. Users can discover plant life cycles and ecosystems in a fully immersive 3D space.",
    features: [
      "Created optimized 3D assets and environments in Blender for mobile VR",
      "Implemented intuitive gaze and controller-based locomotion systems",
      "Engineered an interactive growth simulation using Unity particle systems"
    ],
    techStack: ["Unity", "Meta Quest 2", "Blender"],
    color: "#10b981", // Emerald
    modelPath: "/models/zenflora.glb",
    category: "VR/Education",
    featured: true,
  },
  {
    id: "5",
    title: "Selsoft HR Dashboard",
    slug: "selsoft-hr-dashboard",
    shortDesc: "Production backend for HR dashboard",
    fullDesc: "A comprehensive enterprise HR management dashboard handling employee records, payroll processing, and performance tracking. Built with a focus on data security and scalable architecture.",
    features: [
      "Architected a microservices-based NestJS backend with PostgreSQL",
      "Implemented Redis caching layer reducing complex query latency by 60%",
      "Developed a robust RBAC (Role-Based Access Control) system using Prisma"
    ],
    techStack: ["Next.js 14", "NestJS", "Prisma", "PostgreSQL", "Redis"],
    color: "#8b5cf6", // Violet
    modelPath: "/models/selsoft.glb",
    category: "Web Development",
    featured: true,
  },
  {
    id: "6",
    title: "IPL Prediction System",
    slug: "ipl-prediction-system",
    shortDesc: "Sports analytics and prediction",
    fullDesc: "A machine learning pipeline that analyzes historical cricket data to predict match outcomes and player performances. Features interactive visualizations for deep statistical insights.",
    features: [
      "Engineered feature extraction from 10+ years of ball-by-ball IPL data",
      "Trained ensemble machine learning models achieving 78% prediction accuracy",
      "Built an interactive data visualization dashboard using Streamlit"
    ],
    techStack: ["Python", "ML", "data viz"],
    color: "#ec4899", // Pink
    modelPath: "/models/ipl.glb",
    category: "Data Science",
    featured: false,
  },
];
