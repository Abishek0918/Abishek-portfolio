"use client";

import { motion } from "framer-motion";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Milestone {
  period: string;
  title: string;
  detail: string;
  accent?: boolean; // teal highlight dot
}

const MILESTONES: Milestone[] = [
  {
    period: "2023",
    title: "Started B.Tech — AI & Data Science",
    detail: "KGISL Institute of Technology, Coimbatore",
  },
  {
    period: "Jun–Jul 2025",
    title: "Web Dev Intern · Gateway Software Solutions",
    detail: "Built and shipped internal tooling for client-facing web products.",
  },
  {
    period: "Dec 2025",
    title: "🏆 1st Place — Hackfest 2025",
    detail: "Stroke Rehab VR: gamified motor-recovery app with live physiotherapist dashboard.",
    accent: true,
  },
  {
    period: "Jan 2026",
    title: "🏆 1st Place — U&Me Hackathon",
    detail: "Received Microsoft Bangalore campus visit offer alongside the win.",
    accent: true,
  },
  {
    period: "Mar 2026",
    title: "AI Developer Intern · Selsoft Inc.",
    detail: "Joined to build the company's next-generation HR management platform.",
  },
  {
    period: "Jul 2026",
    title: "Delivered Multi-tenant HR Platform + PickleTime",
    detail:
      "Production NestJS + Next.js 14 system adopted by Selsoft's own HR team. Also shipped PickleTime, an internal scheduling app, in the same period.",
    accent: true,
  },
  {
    period: "Now",
    title: "Final Year · Open to Opportunities",
    detail:
      "Graduating 2027. Looking for AI product, full-stack, or immersive-tech roles where I can ship things that matter.",
    accent: true,
  },
];

// ─── Timeline ─────────────────────────────────────────────────────────────────

export function Timeline() {
  return (
    <section
      id="timeline"
      style={{
        background: "#0f0f0f",
        padding: "80px 0 96px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
          Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700,
            color: "#ffffff",
            margin: "0 0 56px",
          }}
        >
          How I got here
        </motion.h2>

        {/* Milestones */}
        <div style={{ position: "relative" }}>
          {/* Vertical connector line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "6px",
              top: "8px",
              bottom: "8px",
              width: "1px",
              background:
                "linear-gradient(to bottom, rgba(20,184,166,0.4), rgba(20,184,166,0.08))",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {MILESTONES.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  display: "flex",
                  gap: "20px",
                  paddingBottom: i < MILESTONES.length - 1 ? "36px" : "0",
                }}
              >
                {/* Dot */}
                <div
                  style={{
                    flexShrink: 0,
                    width: "13px",
                    height: "13px",
                    borderRadius: "50%",
                    marginTop: "3px",
                    background: m.accent ? "#14b8a6" : "rgba(255,255,255,0.12)",
                    border: m.accent
                      ? "2px solid rgba(20,184,166,0.4)"
                      : "2px solid rgba(255,255,255,0.08)",
                    boxShadow: m.accent
                      ? "0 0 10px rgba(20,184,166,0.45)"
                      : "none",
                    position: "relative",
                    zIndex: 1,
                  }}
                />

                {/* Content */}
                <div style={{ flex: 1, paddingBottom: "4px" }}>
                  <p
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      color: m.accent ? "#14b8a6" : "rgba(255,255,255,0.3)",
                      margin: "0 0 6px",
                      textTransform: "uppercase",
                    }}
                  >
                    {m.period}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#ffffff",
                      margin: "0 0 6px",
                      lineHeight: 1.3,
                    }}
                  >
                    {m.title}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.45)",
                      margin: 0,
                      lineHeight: 1.65,
                    }}
                  >
                    {m.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
