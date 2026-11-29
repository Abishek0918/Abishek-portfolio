// Single source of truth for all portfolio copy shown on the landing page.
// Project case studies live in /content/projects/*.md.

export const profile = {
  name: "Abishek S",
  wordmark: "ABISHEK",
  role: "AI & Full-Stack Engineer",
  education: "Final-year B.Tech, AI & Data Science · KGISL Institute of Technology",
  location: "Coimbatore, India",
  email: "abis07008@gmail.com",
  phone: "+91 96294 69933",
  phoneHref: "tel:+919629469933",
  github: "github.com/Abishek0918",
  githubHref: "https://github.com/Abishek0918",
  status: "Available for fresher roles",
};

/** Landing sections that drive a particle preset, in scroll order. */
export const SECTIONS = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

/** Brand colours, borrowed from the Remix brand cycle. One per section. */
export const BRAND = {
  blue: "#2dacf9",
  green: "#7ce95a",
  yellow: "#ffdf5f",
  pink: "#fa73da",
  red: "#ff3c32",
  violet: "#a78bfa",
};
export const SECTION_COLORS = [
  BRAND.red,
  BRAND.green,
  BRAND.blue,
  BRAND.yellow,
  BRAND.pink,
  BRAND.violet,
];

export const hero = {
  title: ["The full-stack", "AI engineer"],
  body: "I build production backends, computer-vision pipelines and VR experiences — from LLM-powered security tooling to a hackathon-winning stroke-rehab app on Meta Quest.",
  stats: [
    { value: "6", label: "shipped projects" },
    { value: "6", label: "podium finishes" },
    { value: "3", label: "internships" },
    { value: "1", label: "return offer" },
  ],
};

export const about = {
  title: "Built where AI meets real users",
  body: "I'm a final-year AI & Data Science student who likes the unglamorous half of AI: getting models out of notebooks and into software people actually use. I care about latency budgets, calibrated predictions, and interfaces that feel instant.",
  points: [
    {
      title: "AI-first",
      body: "LLM pipelines, prompt engineering, local models with Ollama, and classical ML with honest calibration.",
    },
    {
      title: "Production-grade",
      body: "Shipped a NestJS + Prisma + Redis HR platform at Selsoft that the HR team migrated onto.",
    },
    {
      title: "Hackathon-proven",
      body: "Six podium finishes, including 1st at Hackfest 2025 and the U&Me Hackathon at CIT.",
    },
    {
      title: "Immersive by default",
      body: "Unity, Oculus SDK and Blender — hand-tracked VR for medicine and education.",
    },
  ],
};

export const projectsIntro = {
  title: "Six projects, one stack",
  body: "From edge-deployed computer vision to a production HR platform. Pick a project to see the core of how it works.",
};

/** Code shown in the project explorer, keyed by slug. */
export const projectShowcase: Record<
  string,
  {
    file: string;
    lang: "py" | "ts" | "cs";
    code: string;
    metrics: { value: string; label: string }[];
  }
> = {
  codeguardai: {
    file: "scanner.py",
    lang: "py",
    code: `@app.post("/scan")
async def scan(file: UploadFile):
    src = await file.read()
    # static pre-filter + LLM pass, concurrently
    static, semantic = await asyncio.gather(
        bandit_prefilter(src),
        llm_analyze(chunk_by_function(src)),
    )
    return merge_findings(static, semantic)`,
    metrics: [
      { value: "1.8s", label: "avg scan per file (from 4s)" },
      { value: "−40%", label: "false positives" },
      { value: "12", label: "real vulns found in benchmark" },
    ],
  },
  "license-plate-detection": {
    file: "alpr.py",
    lang: "py",
    code: `model = YOLO("plates-v8n.engine")  # TensorRT FP16

for frame in camera_stream(0):
    for box in model(frame).boxes:
        plate = warp_perspective(frame, box)
        plate = clahe(plate)
        text = ocr(plate, config="--psm 8")
        gate.publish(text)`,
    metrics: [
      { value: "89%", label: "full-plate OCR accuracy" },
      { value: "34ms", label: "inference on Jetson Nano" },
      { value: "30+", label: "FPS at 720p" },
    ],
  },
  "stroke-rehab-vr": {
    file: "RepScorer.cs",
    lang: "cs",
    code: `void Update() {
    if (!hand.IsHighConfidence) {
        PauseScoring();  // no phantom inputs
        return;
    }
    float q = Quality(angularVelocity, rangeOfMotion, jerk);
    session.Add(new Rep(q, Time.time));
}`,
    metrics: [
      { value: "1st", label: "place, Hackfest 2025" },
      { value: "24", label: "hand joints tracked" },
      { value: "36h", label: "from idea to demo" },
    ],
  },
  "zenflora-vr": {
    file: "GrowthSim.cs",
    lang: "cs",
    code: `IEnumerator Grow(Spline stem, PlantSpecies sp) {
    for (float t = 0; t <= 1; t += Time.deltaTime * sp.speed) {
        vfx.SetFloat("Growth", t);
        if (sp.TryLeafAt(t, out var node))
            Instantiate(sp.leaf, stem.Eval(node), stem.Rot(node));
        yield return null;
    }
}`,
    metrics: [
      { value: "72", label: "FPS on Quest 2" },
      { value: "<2k", label: "triangles per hero prop" },
      { value: "80", label: "students in live demos" },
    ],
  },
  "selsoft-hr-dashboard": {
    file: "payroll.controller.ts",
    lang: "ts",
    code: `@Get("payroll/summary")
@Roles("hr", "finance")
async summary(@User() user: JwtUser) {
  return this.cache.wrap(\`payroll:\${user.orgId}\`, 300, () =>
    this.prisma.payroll.groupBy({
      by: ["department"],
      _sum: { salary: true },
    }),
  );
}`,
    metrics: [
      { value: "12ms", label: "cached payroll report (from 3.8s)" },
      { value: "200", label: "employee records migrated" },
      { value: "✓", label: "full-time return offer" },
    ],
  },
  "ipl-prediction-system": {
    file: "model.py",
    lang: "py",
    code: `X["rrr_ratio"] = X.required_rr / X.current_rr
X["venue_form"] = rolling_venue_avg(X, last=5)

ensemble = WeightedEnsemble(
    [xgb, log_reg, forest],
    weights=calibration_weights(holdout),
)
model = CalibratedClassifierCV(ensemble, method="sigmoid")`,
    metrics: [
      { value: "78%", label: "accuracy on unseen 2024 season" },
      { value: "0.14", label: "Brier score (from 0.19)" },
      { value: "650k", label: "deliveries modelled" },
    ],
  },
};

export const stackWords = [
  "PYTHON",
  "TYPESCRIPT",
  "NEXT.JS",
  "NESTJS",
  "FASTAPI",
  "OPENCV",
  "YOLO",
  "OLLAMA",
  "POSTGRES",
  "REDIS",
  "DOCKER",
  "UNITY",
];

export const skills = {
  title: "A big toolkit, a small mental model",
  body: "I pick boring, well-understood tools and push them hard. Here's what I reach for across the stack.",
  groups: [
    { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "HTML5", "CSS3"] },
    { title: "Frontend", items: ["React", "Next.js 14", "Tailwind CSS", "Framer Motion", "State management"] },
    { title: "Backend & APIs", items: ["NestJS", "Node.js", "Express", "FastAPI", "Flask", "Socket.io", "JWT · RBAC"] },
    { title: "Data & DevOps", items: ["PostgreSQL", "MySQL", "Redis", "Prisma", "Firebase", "Docker", "Multi-tenant"] },
    { title: "AI & Vision", items: ["OpenAI API", "Ollama", "Prompt engineering", "OpenCV", "YOLO", "OCR"] },
    { title: "AI-assisted dev", items: ["Local LLM integration", "Agentic workflows", "Rapid prototyping"] },
    { title: "AR / VR & 3D", items: ["Unity 3D", "Oculus SDK", "Blender", "Motion tracking", "Three.js"] },
    { title: "Tools", items: ["Git", "GitHub", "SonarQube", "Figma", "Postman", "VS Code", "Bun"] },
  ],
};

export const journey = {
  title: "Experience & wins",
  body: "Real teams, real deadlines, and a habit of finishing on the podium.",
  experience: [
    {
      role: "Intern",
      org: "Pointonezero",
      period: "Currently",
      detail: "Working with the team on live product work alongside my final-year studies.",
    },
    {
      role: "AI Developer Intern",
      org: "Selsoft Inc.",
      period: "Mar – Jul 2026",
      detail: "Built a production HR platform (Next.js 14, NestJS, Prisma, PostgreSQL, Redis). Earned a full-time return offer.",
    },
    {
      role: "Web Development Intern",
      org: "Gateway Software Solutions",
      period: "Jun – Jul 2025",
      detail: "Shipped responsive web interfaces and REST integrations for client projects.",
    },
  ],
  achievements: [
    { place: "1st", event: "Hackfest 2025", host: "M. Kumarasamy College of Engineering" },
    { place: "1st", event: "U&Me Hackathon", host: "Coimbatore Institute of Technology · Microsoft Bangalore visit offer" },
    { place: "1st", event: "Rotaract Event", host: "KPR Institute of Technology and Engineering" },
    { place: "2nd", event: "PyExpo", host: "KGISL Institute of Technology" },
    { place: "2nd", event: "Line Following Bot", host: "Kumaraguru College of Technology" },
    { place: "3rd", event: "Hackfest26", host: "M. Kumarasamy College of Engineering" },
    { place: "★", event: "Coddisia Healthcare Event", host: "Winning project put on display" },
  ],
};

export const contact = {
  title: "Take me for a test drive",
  body: "I'm looking for full-time roles in AI engineering and full-stack development. If you're building something ambitious, I'd love to hear about it.",
  side: {
    title: "Currently",
    lines: [
      "Final year, B.Tech AI & Data Science",
      "Based in Coimbatore — open to relocation and remote",
      "Replies within a day",
    ],
  },
};
