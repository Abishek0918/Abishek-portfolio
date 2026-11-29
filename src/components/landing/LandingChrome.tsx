"use client";

import { useEffect, useRef, useState } from "react";
import { landingScroll } from "@/lib/landingScroll";
import { SECTIONS, profile } from "@/lib/site";

/** Big hero wordmark that shrinks into the header logo as you scroll. */
function ScrollWordmark() {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vw = window.innerWidth;
      const bigW = Math.min(vw - 40, 1180);
      const bigX = (vw - bigW) / 2;
      const bigY = vw < 640 ? 64 : 72;
      const smallW = vw < 640 ? 120 : 150;
      const p = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.42), 0), 1);
      const e = 1 - Math.pow(1 - p, 3);
      const s = 1 + (smallW / bigW - 1) * e;
      const x = bigX + (20 - bigX) * e;
      const y = bigY + (22 - bigY) * e;
      el.style.width = `${bigW}px`;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      aria-label={`${profile.name} — back to top`}
      onClick={() => landingScroll().jumpTo(0)}
      className="fixed left-0 top-0 z-40 origin-top-left cursor-pointer will-change-transform"
      style={{ width: 1180, filter: "drop-shadow(0 0 18px color-mix(in srgb, var(--brand-cycle) 45%, transparent))" }}
    >
      <svg viewBox="0 0 1000 150" className="block w-full" aria-hidden="true">
        <defs>
          <pattern id="wm-stripes" width="1000" height="10" patternUnits="userSpaceOnUse">
            <rect width="1000" height="7" fill="var(--brand-cycle)" />
          </pattern>
        </defs>
        <g transform="skewX(-12) translate(18 0)">
          <text
            x="0"
            y="132"
            textLength="960"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="var(--font-display), sans-serif"
            fontWeight={900}
            fontSize="150"
            fill="url(#wm-stripes)"
          >
            {profile.wordmark}
          </text>
        </g>
      </svg>
    </button>
  );
}

function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="flex justify-end p-4">
        <button type="button" onClick={onClose} className="mono-label rounded-md border border-white/15 bg-white/5 px-3 py-2 text-white">
          Close
        </button>
      </div>
      <nav className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-1 px-6" onClick={(e) => e.stopPropagation()}>
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => landingScroll().jumpTo(i), 30);
            }}
            className="group flex items-baseline gap-5 border-b border-white/10 py-4 text-left"
          >
            <span className="mono-label text-muted">0{i + 1}</span>
            <span className="text-4xl font-bold tracking-tight text-white transition-colors group-hover:text-brand md:text-6xl">
              {s.label}
            </span>
          </button>
        ))}
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="pill-btn" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="pill-btn" href={profile.githubHref} target="_blank" rel="noreferrer">GitHub</a>
          <a className="pill-btn" href={profile.phoneHref}>{profile.phone}</a>
        </div>
      </nav>
    </div>
  );
}

const NAV_TRACK = 11;
const NAV_ITEM = 16;
const NAV_GAP = 8;

/**
 * Remix-style progress rail: frosted panel with a glowing fill that follows the
 * scroll-morph value. Full labels on very wide screens; on smaller desktops it
 * collapses to the rail and expands on hover/focus so it never covers content.
 */
function SectionNav() {
  const [{ morph, active }, setState] = useState({ morph: 0, active: 0 });
  useEffect(() => landingScroll().subscribe((s) => setState({ morph: s.morph, active: s.active })), []);

  const count = SECTIONS.length;
  const step = NAV_ITEM + NAV_GAP;
  const trackH = (count - 1) * step + NAV_ITEM;
  const m = Math.min(Math.max(morph, 0), count - 1);
  const center = (i: number) => i * step + NAV_ITEM / 2;
  const fill = Math.max(NAV_TRACK, NAV_ITEM / 2 + (m / (count - 1)) * (trackH - NAV_ITEM / 2), center(active));

  return (
    <aside
      aria-label="Page sections"
      className="group fixed bottom-4 left-4 z-30 hidden rounded-3xl bg-black/20 p-[14px] backdrop-blur-[18px] transition-[padding] duration-300 hover:p-6 focus-within:p-6 lg:block 2xl:bottom-5 2xl:left-5 2xl:p-6"
    >
      <div className="relative">
        <div className="absolute inset-y-0 left-0" style={{ width: NAV_TRACK }}>
          <div className="absolute inset-0 rounded-3xl bg-black/15" />
          <div
            className="absolute left-0 top-0 rounded-3xl transition-[height] duration-100 ease-out"
            style={{
              width: NAV_TRACK,
              height: fill,
              background: "var(--brand-cycle)",
              boxShadow: "0 0 2px var(--brand-cycle), 0 0 8px var(--brand-cycle)",
            }}
          />
        </div>
        <ul className="relative m-0 flex list-none flex-col p-0" style={{ gap: NAV_GAP }}>
          {SECTIONS.map((sec, i) => {
            const covered = fill >= center(i);
            return (
              <li key={sec.id} className="flex shrink-0 items-center" style={{ paddingLeft: NAV_TRACK + 16, minHeight: NAV_ITEM }}>
                <span
                  className="absolute h-1 w-1 rounded-full"
                  style={{ left: (NAV_TRACK - 4) / 2, top: center(i) - 2, background: covered ? "transparent" : "#dee2e6" }}
                />
                <button
                  type="button"
                  onClick={() => landingScroll().jumpTo(i)}
                  aria-current={active === i ? "true" : undefined}
                  className={`flex max-w-0 items-center overflow-hidden whitespace-nowrap font-mono text-[12px] uppercase opacity-0 transition-all duration-300 hover:!text-brand focus-visible:max-w-[240px] focus-visible:opacity-100 group-focus-within:max-w-[240px] group-focus-within:opacity-100 group-hover:max-w-[240px] group-hover:opacity-100 2xl:max-w-[240px] 2xl:opacity-100 ${
                    active === i ? "font-bold text-white" : "text-white/50"
                  }`}
                  style={{ height: NAV_ITEM, lineHeight: `${NAV_ITEM}px` }}
                >
                  {sec.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export function LandingChrome() {
  const [menu, setMenu] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // ↓ / ↑ (and j / k) jump between sections, like remix.run
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const ls = landingScroll();
      if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        ls.jumpTo(ls.state.active + 1);
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        ls.jumpTo(ls.state.active - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <ScrollWordmark />
      <div
        className={`mono-label pointer-events-none fixed left-5 top-6 z-30 hidden text-white/80 transition-opacity duration-300 sm:block ${
          atTop ? "opacity-100" : "opacity-0"
        }`}
      >
        Scroll or press ↓ and ↑
      </div>
      <button
        type="button"
        onClick={() => setMenu(true)}
        className="mono-label fixed right-4 top-4 z-40 rounded-md border border-white/15 bg-black/60 px-3 py-2 text-white backdrop-blur transition-colors hover:border-white/40"
      >
        Menu
      </button>
      <SectionNav />
      <Menu open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
