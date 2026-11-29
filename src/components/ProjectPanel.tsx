"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useDragControls } from "framer-motion";
import { useStore } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";
import Link from "next/link";
import { 
  IconX,
  IconBrandPython, 
  IconBrandReact, 
  IconBrandDocker, 
  IconBrandJavascript,
  IconBrandTypescript,
  IconBrandOpenai,
  IconBrandNextjs,
  IconDatabase,
  IconCode,
  IconBrandUnity,
  IconDeviceVisionPro,
  IconBrandMeta,
  IconBrandFirebase,
  IconBrandBlender,
  IconBrandTailwind,
  IconChartBar
} from "@tabler/icons-react";

export function ProjectPanel() {
  const { selectedProjectId, setSelectedProject } = useStore();
  const [isMobile, setIsMobile] = useState(false);
  const dragControls = useDragControls();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const project = PROJECTS.find((p) => p.id === selectedProjectId);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProjectId) {
      window.addEventListener("keydown", handleKeyDown);
      // Dim the canvas
      const canvasWrapper = document.querySelector(".canvas-wrapper") as HTMLElement || document.querySelector("canvas")?.parentElement;
      if (canvasWrapper) {
        canvasWrapper.style.transition = "filter 0.3s ease";
        canvasWrapper.style.filter = "brightness(0.35)";
      }
    } else {
      const canvasWrapper = document.querySelector(".canvas-wrapper") as HTMLElement || document.querySelector("canvas")?.parentElement;
      if (canvasWrapper) {
        canvasWrapper.style.filter = "brightness(1)";
      }
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      const canvasWrapper = document.querySelector(".canvas-wrapper") as HTMLElement || document.querySelector("canvas")?.parentElement;
      if (canvasWrapper) {
        canvasWrapper.style.filter = "brightness(1)";
      }
    };
  }, [selectedProjectId, setSelectedProject]);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.y > 100 || info.velocity.y > 500) {
      setSelectedProject(null);
    }
  };

  const getTechIcon = (tech: string) => {
    const t = tech.toLowerCase();
    if (t.includes("python") || t.includes("flask") || t.includes("fastapi")) return <IconBrandPython size={20} />;
    if (t.includes("react")) return <IconBrandReact size={20} />;
    if (t.includes("docker")) return <IconBrandDocker size={20} />;
    if (t.includes("javascript")) return <IconBrandJavascript size={20} />;
    if (t.includes("typescript")) return <IconBrandTypescript size={20} />;
    if (t.includes("openai") || t.includes("ollama") || t.includes("ml")) return <IconBrandOpenai size={20} />;
    if (t.includes("next.js")) return <IconBrandNextjs size={20} />;
    if (t.includes("redis") || t.includes("postgresql") || t.includes("prisma")) return <IconDatabase size={20} />;
    if (t.includes("unity")) return <IconBrandUnity size={20} />;
    if (t.includes("oculus") || t.includes("quest") || t.includes("vr")) return <IconDeviceVisionPro size={20} />;
    if (t.includes("firebase")) return <IconBrandFirebase size={20} />;
    if (t.includes("blender")) return <IconBrandBlender size={20} />;
    if (t.includes("tailwind")) return <IconBrandTailwind size={20} />;
    if (t.includes("data viz")) return <IconChartBar size={20} />;
    return <IconCode size={20} />;
  };

  return (
    <AnimatePresence>
      {selectedProjectId && project && (
        <motion.div
          initial={isMobile ? { y: "100%" } : { x: 460 }}
          animate={isMobile ? { y: 0 } : { x: 0 }}
          exit={isMobile ? { y: "100%" } : { x: 460 }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          drag={isMobile ? "y" : false}
          dragControls={dragControls}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="fixed z-50 flex flex-col md:right-0 md:top-0 md:bottom-0 md:w-[460px] md:h-full w-full h-[85vh] bottom-0"
          style={{
            backgroundColor: "rgba(10,10,10,0.92)",
            backdropFilter: "blur(20px)",
            borderLeft: isMobile ? "none" : "1px solid rgba(255,255,255,0.08)",
            borderTopLeftRadius: isMobile ? "20px" : "0",
            borderTopRightRadius: isMobile ? "20px" : "0",
          }}
        >
          {isMobile && (
            <div className="w-full h-8 flex justify-center items-center cursor-grab active:cursor-grabbing">
              <div className="w-12 h-1.5 bg-white/20 rounded-full" />
            </div>
          )}

          {/* Top color strip */}
          <div
            className="w-full shrink-0"
            style={{ height: "4px", backgroundColor: project.color }}
          />

          {/* Scrollable Content Container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-8 pb-32"
          >
            {/* Header */}
            <div className="relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute -top-2 right-0 p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors hidden md:block"
              >
                <IconX size={24} />
              </button>
              <div className="text-xs font-semibold tracking-wider text-white/50 uppercase mb-2">
                {project.category}
              </div>
              <h2
                className="text-3xl font-bold text-white pr-10"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {project.title}
              </h2>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-teal-900/30 text-teal-300 border border-teal-800/50"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="h-px w-full bg-white/10" />

            {/* The Project */}
            <section>
              <h3 className="text-lg font-semibold text-white mb-3">The project</h3>
              <p className="text-white/70 leading-relaxed text-sm">
                <strong className="text-white/90">{project.shortDesc}.</strong>{" "}
                {project.fullDesc}
              </p>
            </section>

            {/* What I built */}
            <section>
              <h3 className="text-lg font-semibold text-white mb-3">What I built</h3>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm text-white/70">
                    <span className="text-teal-400 mr-3 mt-1 text-[10px]">▶</span>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Stack */}
            <section>
              <h3 className="text-lg font-semibold text-white mb-4">Stack</h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                {project.techStack.map((tech) => (
                  <div key={tech} className="flex items-center gap-3 text-white/80">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/60">
                      {getTechIcon(tech)}
                    </div>
                    <span className="text-sm font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Links */}
            <section className="mt-4 flex flex-col gap-4">
              <div className="flex gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-white text-black py-3 px-4 rounded-xl font-semibold text-sm text-center hover:bg-white/90 transition-colors"
                  >
                    View on GitHub →
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-white/10 text-white py-3 px-4 rounded-xl font-semibold text-sm text-center hover:bg-white/20 transition-colors"
                  >
                    Live Demo →
                  </a>
                )}
              </div>
              <Link
                href={`/project/${project.slug}`}
                className="text-center text-sm font-medium text-white/60 hover:text-white mt-2 transition-colors inline-block"
              >
                Read full case study →
              </Link>
            </section>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
