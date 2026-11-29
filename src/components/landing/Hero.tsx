"use client";

import { useEffect, useRef, useState } from "react";
import { hero, profile } from "@/lib/site";
import { landingScroll } from "@/lib/landingScroll";

const CHANNELS = [
  { id: "email", label: "email", value: profile.email, href: `mailto:${profile.email}` },
  { id: "github", label: "github", value: profile.github, href: profile.githubHref },
  { id: "phone", label: "phone", value: profile.phone, href: profile.phoneHref },
] as const;

function ChannelIcon({ id }: { id: string }) {
  const common = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 } as const;
  if (id === "github")
    return (
      <svg {...common}>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    );
  if (id === "phone")
    return (
      <svg {...common}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}


/** Themed replacement for a native <select>: glass menu, brand-colour highlight, full keyboard support. */
function ChannelPicker({
  value,
  onChange,
}: {
  value: (typeof CHANNELS)[number];
  onChange: (c: (typeof CHANNELS)[number]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function toggle() {
    setHi(Math.max(0, CHANNELS.findIndex((c) => c.id === value.id)));
    setOpen((o) => !o);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      if (!open) return toggle();
      setHi((i) => (i + (e.key === "ArrowDown" ? 1 : CHANNELS.length - 1)) % CHANNELS.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      onChange(CHANNELS[hi]);
      setOpen(false);
    }
  }

  return (
    <div ref={root} className="relative flex border-r border-white/15" onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Contact channel"
        onClick={toggle}
        className="flex items-center gap-2 rounded-l-2xl px-4 font-mono text-[13px] text-white transition-colors hover:bg-white/5"
      >
        <span className="grid h-6 w-6 place-items-center rounded-md text-black" style={{ background: "var(--brand-cycle)" }}>
          <ChannelIcon id={value.id} />
        </span>
        {value.label}
        <svg width="10" height="10" viewBox="0 0 10 10" className={`opacity-60 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true">
          <path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Contact channel"
          className="absolute left-0 top-[calc(100%+8px)] z-50 w-44 overflow-hidden rounded-xl border border-white/15 bg-black/90 p-1 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          style={{ borderTop: "2px solid var(--brand-cycle)" }}
        >
          {CHANNELS.map((c, i) => (
            <li
              key={c.id}
              role="option"
              aria-selected={c.id === value.id}
              onMouseEnter={() => setHi(i)}
              onClick={() => {
                onChange(c);
                setOpen(false);
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 font-mono text-[13px] text-white/80 transition-colors"
              style={i === hi ? { background: "color-mix(in srgb, var(--brand-cycle) 18%, transparent)", color: "#fff" } : undefined}
            >
              <span className="grid h-5 w-5 place-items-center rounded-md" style={{ background: "color-mix(in srgb, var(--brand-cycle) 85%, #000)", color: "#000" }}>
                <ChannelIcon id={c.id} />
              </span>
              {c.label}
              {c.id === value.id && (
                <svg className="ml-auto" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--brand-cycle)" strokeWidth="3" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Remix's `npx remix new my-app` box, reimagined as a way to reach me. */
function ContactCommand() {
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]>(CHANNELS[0]);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(channel.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = channel.href;
    }
  }

  return (
    <div className="flex h-14 w-full max-w-[560px] items-stretch rounded-2xl border border-white/15 bg-black/80 text-left shadow-[0_0_40px_-10px_rgba(255,255,255,0.15)] backdrop-blur">
      <ChannelPicker value={channel} onChange={setChannel} />
      <a href={channel.href} target={channel.id === "github" ? "_blank" : undefined} rel="noreferrer" className="flex min-w-0 flex-1 items-center px-4 font-mono text-[13px] text-white/90 hover:text-white sm:text-[14px]">
        <span className="mr-2 text-white/40">$</span>
        <span className="truncate">
          hire abishek --via <span style={{ color: "var(--brand-cycle)" }}>{channel.value}</span>
        </span>
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${channel.label}`}
        className="grid w-14 place-items-center rounded-r-2xl border-l border-white/15 text-white/70 transition-colors hover:bg-white/5 hover:text-white"
      >
        {copied ? (
          <span className="mono-label text-[10px]" style={{ color: "var(--brand-cycle)" }}>Copied</span>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
      </button>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center px-6 text-center"
      style={{ paddingTop: "calc(96px + min(100vw - 40px, 1180px) * 0.14)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse 40% 36% at 50% 52%, rgba(0,0,0,0.72), rgba(0,0,0,0.15) 85%)" }}
      />
      <div className="flex w-full flex-col items-center gap-6 md:gap-7">
        <span className="mono-label inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-white/85 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7ce95a] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7ce95a]" />
          </span>
          {profile.status}
        </span>
        <h1 className="glow-text max-w-[920px] text-[clamp(42px,6vw,84px)] font-bold leading-none tracking-[-0.03em] text-white" style={{ textWrap: "balance" }}>
          {hero.title[0]}
          <br />
          {hero.title[1]}
        </h1>
        <p className="lede glow-text max-w-[560px]">{hero.body}</p>
        <ContactCommand />
        <button type="button" onClick={() => landingScroll().jumpTo(2)} className="mono-label mt-1 text-white/70 transition-colors hover:text-white">
          See the work ↓
        </button>
      </div>

      <dl className="mt-auto grid w-full max-w-[880px] grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur md:grid-cols-4" style={{ marginBottom: "4vh", marginTop: "8vh" }}>
        {hero.stats.map((s) => (
          <div key={s.label} className="bg-black/75 px-5 py-4 text-left">
            <dt className="mono-label text-muted">{s.label}</dt>
            <dd className="mt-1 text-3xl font-bold tracking-tight text-white">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
