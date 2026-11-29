"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const badgeContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 relative text-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center gap-6 max-w-4xl"
      >
        {/* Label */}
        <motion.div
          variants={itemVariants}
          className="px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium animate-pulse"
        >
          Available for fresher roles
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-[48px] md:text-[80px] font-bold text-white tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          ABISHEK S
        </motion.h1>

        {/* Subtitle Row */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-base text-zinc-400"
        >
          <span>Full-Stack Developer</span>
          <span className="opacity-50">·</span>
          <span>AI Engineer</span>
          <span className="opacity-50">·</span>
          <span>VR Creator</span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-zinc-400 text-lg max-w-2xl text-center leading-relaxed"
        >
          Final-year AI & Data Science engineer. I build production web apps, AI-powered tools, and immersive VR experiences — currently interned at Selsoft Inc.
        </motion.p>

        {/* Achievement Badges */}
        <motion.div
          variants={badgeContainerVariants}
          className="flex flex-wrap items-center justify-center gap-3 mt-2"
        >
          {[
            { icon: "🏆", text: "Hackfest 2025" },
            { icon: "🥇", text: "U&Me Hackathon" },
            { icon: "💼", text: "Selsoft Intern" },
          ].map((badge, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="px-3 py-1.5 rounded-full border border-teal-900/50 bg-teal-950/20 text-teal-300 text-sm font-mono flex items-center gap-2"
            >
              <span>{badge.icon}</span>
              <span>{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Row */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 mt-8"
        >
          <button
            onClick={() => {
              document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-3 rounded-md bg-teal-600 hover:bg-teal-500 text-white font-medium transition-colors w-full sm:w-auto"
          >
            Explore My Work ↓
          </button>
          <Link
            href="https://github.com/Abishek0918"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-md border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800 text-zinc-300 font-medium transition-colors w-full sm:w-auto"
          >
            GitHub →
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 text-sm"
      >
        <span>scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
