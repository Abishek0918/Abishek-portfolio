"use client";

import { motion } from "framer-motion";
import { IconMapPin } from "@tabler/icons-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stats = [
  { value: "6", label: "Projects" },
  { value: "4", label: "Hackathons Won" },
  { value: "5 mo", label: "Production XP" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      style={{
        background: "transparent",
        padding: "96px 0",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "64px",
          alignItems: "center",
        }}
        className="about-grid"
      >
        {/* ── Left: text ── */}
        <div>
          {/* Label */}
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
              margin: "0 0 16px",
            }}
          >
            About
          </motion.p>

          {/* Heading */}
          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.2,
              margin: "0 0 32px",
            }}
          >
            Building at the edge of{" "}
            <span style={{ color: "#14b8a6" }}>web, AI,</span> and{" "}
            <span style={{ color: "#14b8a6" }}>immersive tech</span>
          </motion.h2>

          {/* Para 1 */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            style={{
              fontSize: "15px",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.6)",
              margin: "0 0 20px",
            }}
          >
            I&apos;m Abishek S, a final-year B.Tech student in Artificial Intelligence
            &amp; Data Science at KGISL Institute of Technology, Coimbatore. My work
            sits at the intersection of intelligent systems and user-facing
            engineering — I care as much about the model accuracy as the experience
            of the person using it.
          </motion.p>

          {/* Para 2 */}
          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            style={{
              fontSize: "15px",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.6)",
              margin: "0 0 20px",
            }}
          >
            Most recently, I interned at{" "}
            <strong style={{ color: "rgba(255,255,255,0.85)" }}>
              Selsoft Inc.
            </strong>{" "}
            (March–July 2026) where I delivered a production-grade, multi-tenant
            HR management platform — NestJS API, PostgreSQL + Redis backend,
            Next.js 14 frontend — used by the company&apos;s own HR team before
            my internship ended. I also shipped{" "}
            <strong style={{ color: "rgba(255,255,255,0.85)" }}>
              PickleTime
            </strong>
            , an internal scheduling app, in the same period.
          </motion.p>

          {/* Para 3 */}
          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            style={{
              fontSize: "15px",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.6)",
              margin: 0,
            }}
          >
            I&apos;m actively looking for{" "}
            <strong style={{ color: "rgba(255,255,255,0.85)" }}>
              fresher / new-grad roles
            </strong>{" "}
            graduating in 2027. I&apos;m open to AI product companies, full-stack
            engineering teams, and immersive-tech studios — anywhere that ships
            real software and cares about craft.
          </motion.p>
        </div>

        {/* ── Right: visual ── */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "32px",
          }}
        >
          {/* Monogram */}
          <div
            style={{
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              border: "1px solid rgba(20,184,166,0.2)",
              background:
                "radial-gradient(circle at 40% 40%, rgba(20,184,166,0.08), rgba(20,184,166,0.02))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Outer ring */}
            <div
              style={{
                position: "absolute",
                inset: "-12px",
                borderRadius: "50%",
                border: "1px solid rgba(20,184,166,0.08)",
              }}
            />
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "80px",
                fontWeight: 700,
                color: "#14b8a6",
                lineHeight: 1,
                userSelect: "none",
                letterSpacing: "-4px",
              }}
            >
              AS
            </span>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: "24px",
              alignItems: "center",
            }}
          >
            {stats.map((stat, i) => (
              <div key={stat.label} style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "#ffffff",
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.4)",
                      marginTop: "4px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
                {i < stats.length - 1 && (
                  <div
                    style={{
                      width: "1px",
                      height: "32px",
                      background: "rgba(255,255,255,0.1)",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Location */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "rgba(255,255,255,0.35)",
              fontSize: "13px",
            }}
          >
            <IconMapPin size={14} stroke={1.5} />
            <span>Coimbatore, Tamil Nadu</span>
          </div>
        </motion.div>
      </div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
