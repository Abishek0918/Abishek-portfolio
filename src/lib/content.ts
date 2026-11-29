import fs from "fs";
import path from "path";
import matter from "gray-matter";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ProjectMeta {
  title: string;
  slug: string;
  date: string;
  category: string;
  techStack: string[];
  color: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
}

export interface ProjectContent extends ProjectMeta {
  body: string; // raw markdown (no frontmatter)
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");

function getFilePaths(): string[] {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
}

function parseFile(filename: string): ProjectContent {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, filename), "utf8");
  const { data, content } = matter(raw);

  return {
    title: data.title ?? "",
    slug: data.slug ?? filename.replace(/\.mdx?$/, ""),
    date: data.date ? String(data.date) : "",
    category: data.category ?? "",
    techStack: Array.isArray(data.techStack) ? data.techStack : [],
    color: data.color ?? "#14b8a6",
    githubUrl: data.githubUrl || undefined,
    demoUrl: data.demoUrl || undefined,
    featured: data.featured ?? false,
    body: content.trim(),
  };
}

// ─── Public API ──────────────────────────────────────────────────────────────

/** Sync – used by generateStaticParams */
export function getAllProjectSlugs(): string[] {
  return getFilePaths().map((f) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, f), "utf8");
    const { data } = matter(raw);
    return (data.slug as string) ?? f.replace(/\.mdx?$/, "");
  });
}

export async function getProjectBySlug(slug: string): Promise<ProjectContent> {
  const files = getFilePaths();
  for (const filename of files) {
    const parsed = parseFile(filename);
    if (parsed.slug === slug) return parsed;
  }
  throw new Error(`No project found for slug: "${slug}"`);
}

export async function getAllProjects(): Promise<ProjectMeta[]> {
  return getFilePaths()
    .map((f) => parseFile(f))
    .sort((a, b) => {
      // featured first, then by date desc
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .map(({ body: _body, ...meta }) => meta);
}
