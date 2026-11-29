import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { getProjectBySlug, getAllProjectSlugs, getAllProjects } from "@/lib/content";
import type { ProjectMeta } from "@/lib/content";
import "highlight.js/styles/github-dark.css";
import { Backdrop } from "@/components/landing/Backdrop";

// ─── Static generation ────────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  try {
    const project = await getProjectBySlug(params.slug);
    return {
      title: `${project.title} | Abishek S`,
      description: `Case study: ${project.title} — ${project.category} project by Abishek S.`,
      openGraph: {
        title: `${project.title} | Abishek S`,
        description: `${project.category} • ${project.techStack.join(", ")}`,
        type: "article",
        publishedTime: project.date,
      },
    };
  } catch {
    return { title: "Project | Abishek S" };
  }
}

// ─── Custom markdown components ───────────────────────────────────────────────

const mdComponents: React.ComponentProps<typeof ReactMarkdown>["components"] = {
  h2: ({ children }) => (
    <h2 className="mb-3 mt-10 flex items-center gap-3 text-2xl font-bold tracking-tight text-white glow-text">
      <span className="h-[3px] w-5 rounded-full" style={{ background: "var(--brand-cycle)" }} />
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mb-2 mt-6 text-lg font-semibold text-white">{children}</h3>,
  p: ({ children }) => <p className="my-3 text-[16px] leading-[1.75] text-fg/85">{children}</p>,
  ul: ({ children }) => <ul className="my-4 flex flex-col gap-3">{children}</ul>,
  li: ({ children }) => (
    <li className="relative pl-6 text-[15.5px] leading-[1.7] text-muted">
      <span className="absolute left-0 top-[11px] h-1 w-3 rounded-full" style={{ background: "var(--brand-cycle)" }} />
      {children}
    </li>
  ),
  strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
  em: ({ children }) => <em className="text-white/90">{children}</em>,
  code: ({ children, className }) =>
    className?.startsWith("language-") ? (
      <code className={className}>{children}</code>
    ) : (
      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em]" style={{ color: "var(--brand-cycle)" }}>
        {children}
      </code>
    ),
  pre: ({ children }) => (
    <pre className="my-5 overflow-x-auto rounded-xl border border-white/10 bg-[#0b0d10] p-5 font-mono text-[13px] leading-relaxed">{children}</pre>
  ),
};

/** Which particle preset sits behind each case study. */
const PRESET_BY_SLUG: Record<string, number> = {
  codeguardai: 0,
  "license-plate-detection": 2,
  "stroke-rehab-vr": 1,
  "zenflora-vr": 4,
  "selsoft-hr-dashboard": 3,
  "ipl-prediction-system": 2,
};
const COLOR_BY_PRESET = ["#ff3c32", "#7ce95a", "#2dacf9", "#ffdf5f", "#fa73da", "#a78bfa"];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  let project;
  let allProjects: ProjectMeta[] = [];

  try {
    project = await getProjectBySlug(params.slug);
    allProjects = await getAllProjects();
  } catch {
    notFound();
  }

  // Next two projects in order, so the footer is stable between builds.
  const i = allProjects.findIndex((p) => p.slug === params.slug);
  const others = [1, 2].map((k) => allProjects[(i + k) % allProjects.length]).filter((p) => p.slug !== params.slug);
  const preset = PRESET_BY_SLUG[params.slug] ?? 2;

  return (
    <div style={{ ["--brand-cycle" as string]: COLOR_BY_PRESET[preset] }}>
      <Backdrop fixedPreset={preset} />
      <main className="relative z-10 px-3 pb-24 pt-6 sm:px-6">
        <div className="mx-auto flex max-w-[860px] items-center justify-between">
          <Link href="/#projects" className="font-display text-lg font-black italic tracking-tight" style={{ color: "var(--brand-cycle)" }}>
            ABISHEK
          </Link>
          <Link href="/#projects" className="mono-label rounded-md border border-white/15 bg-black/60 px-3 py-2 text-white backdrop-blur hover:border-white/40">
            ← All projects
          </Link>
        </div>

        <header className="mx-auto mt-[18vh] max-w-[860px] text-center">
          <p className="mono-label text-muted">
            {project!.category} ·{" "}
            {new Date(project!.date).toLocaleDateString("en-IN", { year: "numeric", month: "long" })}
          </p>
          <h1 className="glow-text mt-5 text-[clamp(40px,7vw,84px)] font-bold leading-none tracking-[-0.03em] text-white">{project!.title}</h1>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {project!.techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[12px] text-white/85 backdrop-blur">
                {tech}
              </span>
            ))}
          </div>
        </header>

        <article className="panel mx-auto mt-[22vh] max-w-[860px] px-6 py-4 sm:px-12 sm:py-8">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={mdComponents}>
            {project!.body}
          </ReactMarkdown>
          {(project!.githubUrl || project!.demoUrl) && (
            <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-8">
              {project!.githubUrl && (
                <a href={project!.githubUrl} target="_blank" rel="noopener noreferrer" className="pill-btn primary">
                  View on GitHub →
                </a>
              )}
              {project!.demoUrl && (
                <a href={project!.demoUrl} target="_blank" rel="noopener noreferrer" className="pill-btn">
                  Live demo
                </a>
              )}
            </div>
          )}
        </article>

        {others.length > 0 && (
          <nav aria-label="More projects" className="mx-auto mt-10 grid max-w-[860px] gap-3 sm:grid-cols-2">
            {others.map((p) => (
              <Link key={p.slug} href={`/project/${p.slug}`} className="panel-plain group block p-6 transition-transform hover:-translate-y-0.5">
                <p className="mono-label text-muted">Next · {p.category}</p>
                <p className="mt-2 flex items-center justify-between text-xl font-semibold text-white">
                  {p.title}
                  <span className="transition-transform group-hover:translate-x-1" style={{ color: p.color }}>
                    →
                  </span>
                </p>
              </Link>
            ))}
          </nav>
        )}
      </main>
    </div>
  );
}
