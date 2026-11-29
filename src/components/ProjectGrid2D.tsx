"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/projects";
import { useStore } from "@/lib/store";
import { IconBrandGithub } from "@tabler/icons-react";

export function ProjectGrid2D() {
  const { setSelectedProject } = useStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div
      style={{
        padding: "24px 16px 48px",
        minHeight: "100vh",
        background: "#0f0f0f",
      }}
    >
      {/* Section heading */}
      <div style={{ marginBottom: "24px", textAlign: "center" }}>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "22px",
            fontWeight: 600,
            color: "#ffffff",
            margin: 0,
          }}
        >
          Projects
        </h2>
        <p
          style={{
            fontSize: "13px",
            color: "rgba(255,255,255,0.4)",
            marginTop: "6px",
          }}
        >
          Tap a card to explore details
        </p>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px",
          maxWidth: "600px",
          margin: "0 auto",
        }}
        className="project-grid-2d"
      >
        {PROJECTS.map((project) => {
          const isHovered = hoveredId === project.id;
          const visibleTech = project.techStack.slice(0, 3);
          const extraCount = project.techStack.length - 3;

          return (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
              onClick={() => setSelectedProject(project.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project.id);
                }
              }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                display: "flex",
                flexDirection: "column",
                borderRadius: "12px",
                overflow: "hidden",
                backgroundColor: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
                transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                boxShadow: isHovered
                  ? "0 8px 24px rgba(20,184,166,0.15)"
                  : "0 2px 8px rgba(0,0,0,0.4)",
                transition: "transform 200ms ease, box-shadow 200ms ease",
                outline: "none",
              }}
            >
              {/* Color accent bar */}
              <div
                style={{
                  height: "4px",
                  width: "100%",
                  backgroundColor: project.color,
                  flexShrink: 0,
                }}
              />

              {/* Card body */}
              <div
                style={{
                  padding: "12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  flex: 1,
                }}
              >
                {/* Title */}
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "#ffffff",
                    margin: 0,
                    lineHeight: "1.3",
                  }}
                >
                  {project.title}
                </p>

                {/* Category pill */}
                <span
                  style={{
                    display: "inline-block",
                    alignSelf: "flex-start",
                    padding: "2px 8px",
                    borderRadius: "9999px",
                    fontSize: "10px",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.6)",
                    backgroundColor: "rgba(63,63,70,0.7)", // zinc-700
                    letterSpacing: "0.02em",
                    lineHeight: "1.6",
                  }}
                >
                  {project.category}
                </span>

                {/* Short description */}
                <p
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.5)",
                    margin: 0,
                    lineHeight: "1.5",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {project.shortDesc}
                </p>

                {/* Tech badges */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "4px",
                    marginTop: "auto",
                    paddingTop: "4px",
                  }}
                >
                  {visibleTech.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: "2px 6px",
                        borderRadius: "4px",
                        fontSize: "10px",
                        fontWeight: 500,
                        color: "rgba(94,234,212,0.9)",
                        backgroundColor: "rgba(20,184,166,0.1)",
                        border: "1px solid rgba(20,184,166,0.2)",
                        lineHeight: "1.5",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {extraCount > 0 && (
                    <span
                      style={{
                        padding: "2px 6px",
                        borderRadius: "4px",
                        fontSize: "10px",
                        fontWeight: 500,
                        color: "rgba(255,255,255,0.35)",
                        backgroundColor: "rgba(255,255,255,0.05)",
                        lineHeight: "1.5",
                      }}
                    >
                      +{extraCount} more
                    </span>
                  )}
                </div>

                {/* Bottom row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "8px",
                    marginTop: "4px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {/* GitHub icon button */}
                  <button
                    aria-label={`GitHub link for ${project.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (project.githubUrl) {
                        window.open(project.githubUrl, "_blank", "noopener,noreferrer");
                      }
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      padding: "4px",
                      cursor: project.githubUrl ? "pointer" : "default",
                      color: project.githubUrl
                        ? "rgba(255,255,255,0.5)"
                        : "rgba(255,255,255,0.2)",
                      display: "flex",
                      alignItems: "center",
                      borderRadius: "6px",
                      transition: "color 150ms ease",
                    }}
                  >
                    <IconBrandGithub size={16} />
                  </button>

                  {/* Details link */}
                  <button
                    aria-label={`View details for ${project.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project.id);
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      padding: "0",
                      cursor: "pointer",
                      fontSize: "11px",
                      fontWeight: 500,
                      color: "rgba(94,234,212,0.8)",
                      letterSpacing: "0.02em",
                      transition: "color 150ms ease",
                    }}
                  >
                    Details →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Single-column override for very small screens */}
      <style>{`
        @media (max-width: 399px) {
          .project-grid-2d {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
