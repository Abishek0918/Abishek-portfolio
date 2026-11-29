"use client";

import { useEffect, useRef } from "react";
import { about, contact, journey, profile, skills, stackWords } from "@/lib/site";
import { landingScroll } from "@/lib/landingScroll";

/** 2-column grid of points separated by hairlines, as on remix.run. */
function PointGrid({ points }: { points: readonly { title: string; body: string }[] }) {
  return (
    <div className="grid border-t border-white/12 sm:grid-cols-2">
      {points.map((p, i) => (
        <div
          key={p.title}
          className={`border-white/12 p-6 sm:p-8 ${i % 2 === 0 ? "sm:border-r" : ""} ${i >= 2 ? "border-t" : i === 1 ? "border-t sm:border-t-0" : ""}`}
        >
          <h3 className="text-[17px] font-semibold text-white">{p.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
        </div>
      ))}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-3 py-[26vh] sm:px-6">
      <div className="mx-auto max-w-[1180px]">
        <div className="panel max-w-[680px] overflow-hidden">
          <div className="p-6 sm:p-10">
            <p className="mono-label mb-4 text-muted">About · {profile.education}</p>
            <h2 className="h2">{about.title}</h2>
            <p className="lede mt-5">{about.body}</p>
          </div>
          <PointGrid points={about.points} />
        </div>
      </div>
    </section>
  );
}

/** Sticky wall of stack words that light up as you scroll through it. */
export function StackWall() {
  const ref = useRef<HTMLDivElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    return landingScroll().subscribe(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / Math.max(total, 1), 0), 1);
      const n = words.current.length;
      words.current.forEach((w, i) => {
        if (!w) return;
        const local = Math.min(Math.max(p * (n + 2) - i, 0), 1);
        w.style.opacity = String(0.08 + local * 0.92);
        w.style.transform = `translateY(${(1 - local) * 24}px) scale(${0.92 + local * 0.08})`;
        w.style.textShadow = local > 0.95 ? "0 0 24px rgba(255,223,95,0.55)" : "none";
      });
    });
  }, []);

  return (
    <div ref={ref} aria-label="Technologies I use" className="relative h-[200vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center px-4">
        <p className="mono-label mb-8 text-muted">Everything I need, in a single stack</p>
        <div className="flex max-w-[1100px] flex-wrap justify-center gap-x-6 gap-y-2 sm:gap-x-10">
          {stackWords.map((w, i) => (
            <span
              key={w}
              ref={(n) => {
                words.current[i] = n;
              }}
              className="font-display text-[clamp(30px,6.2vw,88px)] font-black italic leading-[1.05] tracking-tight transition-[text-shadow] duration-300"
              style={{ color: i % 3 === 1 ? "#fff3c4" : "#ffdf5f", opacity: 0.08 }}
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative px-3 py-[24vh] sm:px-6">
      <div className="panel mx-auto max-w-[1180px] overflow-hidden">
        <div className="p-6 sm:p-10">
          <p className="mono-label mb-4 text-muted">Skills</p>
          <h2 className="h2">{skills.title}</h2>
          <p className="lede mt-5 max-w-[720px]">{skills.body}</p>
        </div>
        <div className="grid border-t border-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((g, i) => (
            <div
              key={g.title}
              className={`border-white/12 p-6 ${i > 0 ? "border-t" : ""} sm:border-t-0 ${i % 2 === 0 ? "sm:border-r" : ""} ${
                i >= 2 ? "sm:border-t" : ""
              } lg:border-r ${i % 4 === 3 ? "lg:border-r-0" : ""} ${i >= 4 ? "lg:border-t" : "lg:border-t-0"}`}
            >
              <h3 className="text-[16px] font-semibold text-white">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <li key={it} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[12.5px] text-white/80">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PLACE_COLOR: Record<string, string> = { "1st": "#ffdf5f", "2nd": "#dee2e6", "3rd": "#ff9d5c", "★": "#fa73da" };

export function Journey() {
  return (
    <section id="journey" className="relative px-3 py-[26vh] sm:px-6">
      <div className="mx-auto flex max-w-[1180px] justify-end">
        <div className="panel w-full max-w-[700px] overflow-hidden">
          <div className="p-6 sm:p-10">
            <p className="mono-label mb-4 text-muted">Journey</p>
            <h2 className="h2">{journey.title}</h2>
            <p className="lede mt-5">{journey.body}</p>
          </div>
          <div className="border-t border-white/12 p-6 sm:p-8">
            <h3 className="mono-label mb-5 text-muted">Experience</h3>
            <ol className="relative space-y-6 border-l border-white/15 pl-6">
              {journey.experience.map((e) => (
                <li key={e.org} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full" style={{ background: "var(--brand-cycle)", boxShadow: "0 0 10px var(--brand-cycle)" }} />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-semibold text-white">
                      {e.role} <span className="text-muted">· {e.org}</span>
                    </p>
                    <span className="font-mono text-[12px] text-muted">{e.period}</span>
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{e.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="border-t border-white/12 p-6 sm:p-8">
            <h3 className="mono-label mb-4 text-muted">Podiums & recognition</h3>
            <ul className="divide-y divide-white/10">
              {journey.achievements.map((a) => (
                <li key={a.event} className="flex items-center gap-4 py-3">
                  <span
                    className="grid h-9 w-12 shrink-0 place-items-center rounded-lg border font-mono text-[12px] font-bold"
                    style={{ color: PLACE_COLOR[a.place], borderColor: `${PLACE_COLOR[a.place]}55`, background: `${PLACE_COLOR[a.place]}12` }}
                  >
                    {a.place}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-white">{a.event}</p>
                    <p className="truncate text-[13px] text-muted">{a.host}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative px-3 pt-[24vh] sm:px-6">
      <div className="mx-auto flex max-w-[720px] flex-col gap-4">
        <div className="panel p-6 sm:p-10">
          <p className="mono-label mb-4 text-muted">Contact</p>
          <h2 className="h2">{contact.title}</h2>
          <p className="lede mt-5">{contact.body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="pill-btn primary">
              Email me
            </a>
            <a href={profile.githubHref} target="_blank" rel="noreferrer" className="pill-btn">
              GitHub
            </a>
            <a href={profile.phoneHref} className="pill-btn">
              {profile.phone}
            </a>
          </div>
        </div>
        <div className="panel-plain p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-white glow-text">{contact.side.title}</h3>
          <ul className="mt-3 space-y-1.5 text-[15px] text-muted">
            {contact.side.lines.map((l) => (
              <li key={l}>— {l}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Room for the black hole to form at the very end of the page. */}
      <div className="flex h-[115svh] flex-col items-center justify-end pb-6">
        <p className="mono-label text-white/40">You&apos;ve reached the event horizon</p>
        <p className="mono-label mt-3 text-center text-white/55">
          © {new Date().getFullYear()} {profile.name} · Built with Next.js & Three.js · 130,000 particles
        </p>
      </div>
    </section>
  );
}
