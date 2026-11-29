"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";

// ─── Skill data ───────────────────────────────────────────────────────────────

const SKILL_GROUPS: { category: string; skills: string[] }[] = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TailwindCSS", "Framer Motion"],
  },
  {
    category: "Backend",
    skills: ["NestJS", "FastAPI", "Node.js", "Express", "Prisma", "PostgreSQL", "Redis"],
  },
  {
    category: "AI & ML",
    skills: ["LLM Prompt Eng", "OpenAI API", "OpenCV", "YOLO", "Ollama"],
  },
  {
    category: "AR/VR",
    skills: ["Unity 3D", "Oculus SDK", "WebXR", "Three.js", "Blender"],
  },
  {
    category: "DevOps",
    skills: ["Docker", "Git", "Vercel", "Firebase", "SonarQube"],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns project titles whose techStack contains the skill (case-insensitive substring match) */
function getMatchingProjects(skill: string): string[] {
  return PROJECTS.filter((p) =>
    p.techStack.some((t) => t.toLowerCase().includes(skill.toLowerCase()))
  ).map((p) => p.title);
}

// ─── SkillBadge ──────────────────────────────────────────────────────────────

function SkillBadge({ skill }: { skill: string }) {
  const { setHoveredSkill } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const matchingProjects = getMatchingProjects(skill);
  const hasProjects = matchingProjects.length > 0;

  const handleEnter = () => {
    setIsHovered(true);
    setHoveredSkill(skill);
  };

  const handleLeave = () => {
    setIsHovered(false);
    setHoveredSkill(null);
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <motion.button
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={handleEnter}
        onBlur={handleLeave}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.15 }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 12px",
          borderRadius: "9999px",
          fontSize: "12px",
          fontWeight: 500,
          cursor: "default",
          border: `1px solid ${isHovered ? "rgba(20,184,166,0.6)" : "rgba(20,184,166,0.2)"}`,
          background: isHovered
            ? "rgba(20,184,166,0.12)"
            : "rgba(255,255,255,0.04)",
          color: isHovered ? "#5eead4" : "rgba(255,255,255,0.65)",
          transition: "border-color 150ms ease, background 150ms ease, color 150ms ease",
          whiteSpace: "nowrap",
        }}
        aria-label={
          hasProjects
            ? `${skill} — used in: ${matchingProjects.join(", ")}`
            : skill
        }
      >
        {skill}
      </motion.button>

      {/* Tooltip */}
      {isHovered && hasProjects && (
        <div
          ref={tooltipRef}
          style={{
            position: "absolute",
            bottom: "calc(100% + 8px)",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(10,10,10,0.95)",
            border: "1px solid rgba(20,184,166,0.3)",
            borderRadius: "8px",
            padding: "8px 12px",
            whiteSpace: "nowrap",
            fontSize: "11px",
            color: "rgba(255,255,255,0.7)",
            pointerEvents: "none",
            zIndex: 50,
            boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
          }}
        >
          <span style={{ color: "#14b8a6", fontWeight: 600 }}>Used in: </span>
          {matchingProjects.join(", ")}
          {/* Arrow */}
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderTop: "5px solid rgba(20,184,166,0.3)",
            }}
          />
        </div>
      )}
    </div>
  );
}

// ─── SkillsSection ────────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        background: "#0a0a0a",
        padding: "80px 0 96px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Section header */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#14b8a6",
            margin: "0 0 12px",
          }}
        >
          Skills
        </motion.p>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700,
            color: "#ffffff",
            margin: "0 0 8px",
          }}
        >
          Tools &amp; technologies
        </motion.h2>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            fontSize: "13px",
            color: "rgba(255,255,255,0.35)",
            margin: "0 0 48px",
          }}
        >
          Hover a badge to see which projects use it — and watch the 3D gallery respond.
        </motion.p>

        {/* Skill groups */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.category}
              custom={gi + 3}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
            >
              {/* Category label */}
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  margin: "0 0 12px",
                }}
              >
                {group.category}
              </p>

              {/* Badges */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {group.skills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
