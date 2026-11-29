"use client";

// One scroll tracker shared by the particle scene, the wordmark, the section
// nav and the brand colour. Ported from the remix.run landing page: each
// section owns a scroll "stop", and the continuous morph value holds still
// (a plateau) around each stop so every preset gets a clear moment on screen.

import { SECTIONS, SECTION_COLORS } from "./site";

export type LandingScrollState = {
  /** Continuous preset position, 0 … SECTIONS.length - 1. */
  morph: number;
  /** Section nearest to the current scroll position. */
  active: number;
  scrollY: number;
};

const PLATEAU = 0.46;
const EDGE_PLATEAU = 0.2;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function plateauWithin(t: number, plateau: number) {
  const lo = plateau * 0.5;
  const hi = 1 - lo;
  if (t <= lo) return 0;
  if (t >= hi) return 1;
  return (t - lo) / (hi - lo);
}

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function createLandingScroll() {
  const state: LandingScrollState = { morph: 0, active: 0, scrollY: 0 };
  const listeners = new Set<(s: LandingScrollState) => void>();
  let stops: number[] | null = null;
  let frame = 0;
  let started = false;

  const range = () => Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

  function stopFor(index: number): number | undefined {
    if (index === 0) return 0;
    // The black hole finishes forming at the very bottom of the page.
    if (index === SECTIONS.length - 1) return range();
    const el = document.getElementById(SECTIONS[index].id);
    if (!el) return undefined;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (el.offsetHeight > window.innerHeight) return clamp(top - 80, 0, range());
    return clamp(top + el.offsetHeight / 2 - window.innerHeight / 2, 0, range());
  }

  function getStops() {
    if (stops) return stops;
    const out: number[] = [];
    for (let i = 0; i < SECTIONS.length; i++) {
      const s = stopFor(i);
      if (s === undefined) return null;
      out.push(s);
    }
    stops = out;
    return out;
  }

  function morphFor(y: number) {
    const max = SECTIONS.length - 1;
    const s = getStops();
    if (!s) return (clamp(y, 0, range()) / range()) * max;
    if (y <= s[0]) return 0;
    for (let i = 0; i < max; i++) {
      const from = s[i];
      const to = s[i + 1];
      if (y > to) continue;
      const span = to - from;
      if (span <= 1) return i + 1;
      const plateau = i === 0 || i === max - 1 ? EDGE_PLATEAU : PLATEAU;
      return i + plateauWithin((y - from) / span, plateau);
    }
    return max;
  }

  function measure() {
    const y = window.scrollY;
    const raw = morphFor(y);
    state.active = Math.round(raw);
    state.morph = reducedMotion() ? state.active : raw;
    state.scrollY = y;
    document.documentElement.style.setProperty("--brand-cycle", colorAt(raw));
    listeners.forEach((l) => l(state));
  }

  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      measure();
    });
  }

  function start() {
    if (started) return;
    started = true;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", () => {
      stops = null;
      schedule();
    });
    // Fonts/images can change layout after hydration.
    const ro = new ResizeObserver(() => {
      stops = null;
      schedule();
    });
    ro.observe(document.body);
  }

  return {
    state: state as Readonly<LandingScrollState>,
    subscribe(listener: (s: LandingScrollState) => void) {
      start();
      listeners.add(listener);
      measure();
      return () => {
        listeners.delete(listener);
      };
    },
    jumpTo(index: number) {
      const i = clamp(index, 0, SECTIONS.length - 1);
      const top = stopFor(i);
      if (top === undefined) return;
      window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
    },
  };
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function colorAt(morph: number) {
  const max = SECTION_COLORS.length - 1;
  const m = clamp(morph, 0, max);
  const i = Math.floor(m);
  const t = m - i;
  const a = hexToRgb(SECTION_COLORS[i]);
  const b = hexToRgb(SECTION_COLORS[Math.min(i + 1, max)]);
  const c = a.map((v, k) => Math.round(v + (b[k] - v) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

let singleton: ReturnType<typeof createLandingScroll> | null = null;
export function landingScroll() {
  if (!singleton) singleton = createLandingScroll();
  return singleton;
}
