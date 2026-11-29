"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { PROJECTS } from "@/lib/projects";
import { projectShowcase, projectsIntro } from "@/lib/site";

const KEYWORDS: Record<string, string[]> = {
  py: ["async", "await", "def", "return", "for", "in", "if", "else", "import", "from", "as", "with", "not"],
  ts: ["async", "await", "return", "const", "let", "if", "else", "new", "import", "from", "export"],
  cs: ["void", "if", "return", "float", "var", "new", "for", "out", "yield", "null", "IEnumerator"],
};

function highlight(code: string, lang: "py" | "ts" | "cs"): ReactNode[] {
  const comment = lang === "py" ? "#[^\\n]*" : "\\/\\/[^\\n]*";
  const re = new RegExp(
    `(?<com>${comment})|(?<str>"[^"\\n]*"|'[^'\\n]*'|\`[^\`]*\`)|(?<dec>@\\w+)|(?<num>\\b\\d+(?:\\.\\d+)?\\b)|(?<word>\\b[A-Za-z_]\\w*\\b)(?<call>\\s*\\()?`,
    "g",
  );
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const g = m.groups ?? {};
    if (g.com) out.push(<span key={i++} className="tok-com">{g.com}</span>);
    else if (g.str) out.push(<span key={i++} className="tok-str">{g.str}</span>);
    else if (g.dec) out.push(<span key={i++} className="tok-dec">{g.dec}</span>);
    else if (g.num) out.push(<span key={i++} className="tok-num">{g.num}</span>);
    else if (g.word) {
      const cls = KEYWORDS[lang].includes(g.word) ? "tok-kw" : g.call ? "tok-fn" : undefined;
      out.push(cls ? <span key={i++} className={cls}>{g.word}</span> : g.word);
      if (g.call) out.push(g.call);
    }
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

const ordered = [...PROJECTS].sort((a, b) => Number(b.featured) - Number(a.featured));

export function ProjectExplorer() {
  const [active, setActive] = useState(0);
  const project = ordered[active];
  const show = projectShowcase[project.slug];

  return (
    <section id="projects" className="relative px-3 py-[24vh] sm:px-6">
      <div className="mx-auto mb-10 max-w-[1180px] px-3 text-center">
        <p className="mono-label mb-4 text-muted">Selected work</p>
        <h2 className="h2">{projectsIntro.title}</h2>
        <p className="lede mx-auto mt-5 max-w-[620px] glow-text">{projectsIntro.body}</p>
      </div>

      <div className="panel mx-auto max-w-[1180px] overflow-hidden">
        <div role="tablist" aria-label="Projects" className="flex gap-2 overflow-x-auto border-b border-white/10 p-3 sm:p-4" style={{ scrollbarWidth: "none" }}>
          {ordered.map((p, i) => (
            <button
              key={p.slug}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className="shrink-0 rounded-full border px-4 py-2 text-sm transition-all"
              style={
                i === active
                  ? {
                      color: "#fff",
                      borderColor: "color-mix(in srgb, var(--brand-cycle) 70%, transparent)",
                      background: "color-mix(in srgb, var(--brand-cycle) 18%, transparent)",
                      boxShadow: "0 0 18px -4px var(--brand-cycle)",
                    }
                  : { color: "rgba(255,255,255,0.65)", borderColor: "rgba(255,255,255,0.12)" }
              }
            >
              {p.title}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <div className="flex min-w-0 flex-col">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: project.color, boxShadow: `0 0 12px ${project.color}` }} />
              <span className="mono-label text-muted">{project.category}</span>
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{project.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-fg/90">{project.fullDesc}</p>
            <ul className="mt-5 space-y-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-[14px] leading-snug text-muted">
                  <span className="mt-[7px] h-1 w-3 shrink-0 rounded-full" style={{ background: "var(--brand-cycle)" }} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[12px] text-white/80">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3 lg:mt-auto lg:pt-7">
              <Link href={`/project/${project.slug}`} className="pill-btn primary">
                Read the case study →
              </Link>
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="pill-btn">
                  Source
                </a>
              )}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d10]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-2 font-mono text-[12px] text-white/50">{show.file}</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75] text-white/90 sm:text-[13px]">
                <code>{highlight(show.code, show.lang)}</code>
              </pre>
            </div>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
              {show.metrics.map((m) => (
                <div key={m.label} className="bg-black/80 p-4">
                  <dd className="text-xl font-bold tracking-tight text-white sm:text-2xl" style={{ textShadow: "0 0 18px color-mix(in srgb, var(--brand-cycle) 60%, transparent)" }}>
                    {m.value}
                  </dd>
                  <dt className="mt-1 text-[12px] leading-snug text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
