"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";

export function RoadSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-20% 0px" });
  const [hint, setHint] = useState(true);

  useEffect(() => {
    if (isInView) {
      const t = setTimeout(() => setHint(false), 3000);
      return () => clearTimeout(t);
    }
  }, [isInView]);

  return (
    <section
      ref={ref}
      id="road"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "transparent" }}
    >
      {/* Section label */}
      <div className="relative z-20 text-center px-6 mb-12 pointer-events-none select-none">
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "#14b8a6" }}
        >
          Always moving forward
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            background: "linear-gradient(135deg, #ffffff 0%, #5eead4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          The Drive Never Stops
        </h2>
        <p
          className="mt-4 text-sm md:text-base max-w-md mx-auto leading-relaxed"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          Move your mouse left and right to steer the car below.
        </p>
      </div>

      {/* Mouse hint */}
      {hint && isInView && (
        <div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium animate-bounce"
          style={{
            background: "rgba(20,184,166,0.15)",
            border: "1px solid rgba(20,184,166,0.35)",
            color: "#5eead4",
          }}
        >
          <span>←</span>
          <span>Move mouse to steer</span>
          <span>→</span>
        </div>
      )}
    </section>
  );
}
