/** Everything the home page says about Shendy. */

export const CV_PATH = "/assets/CV_Shendy Putra Perdana Yohansah.pdf";

export const LINKS = {
  email: "shendyppy@gmail.com",
  linkedin: "https://www.linkedin.com/in/shendyppy/",
  github: "https://github.com/shendyppy",
  instagram: "https://www.instagram.com/shendyppy/",
};

export const FOCUS_AREAS = [
  {
    title: "Product definition",
    detail: "PRDs, access models, and engineering-ready stories",
  },
  {
    title: "Frontend & prototyping",
    detail: "Interactive user flows and production web interfaces",
  },
  {
    title: "AI-assisted specs",
    detail: "Structured spec workflows built with engineering teams",
  },
];

export type Job = {
  role: string;
  org: string;
  /** Left out where it would identify a client who asked not to be named. */
  domain?: string;
  type: string;
  /** Where the work was based (most of it was remote; the Experience section says so). */
  location: string;
  period: string;
  points: string[];
};

export const EXPERIENCE: Job[] = [
  {
    role: "Product Analyst",
    org: "Daya Dimensi Indonesia",
    domain: "HR Tech",
    type: "Full-time",
    location: "Jakarta, Indonesia",
    period: "Sep 2026 – Present",
    points: [
      "Own end-to-end product definition for EngaugeMetrics — a full-scale revamp of EnGauge spanning the assessment engine, item bank, test delivery, results reporting, licensing, and access control.",
      "Shape the scope, roadmap, participant journeys, and delivery order: first decide what carries over, what improves, and what waits, then sequence the pieces so teams can build on each other.",
      "Prototype the risky flows right in the frontend codebase (Vite, Bun) so scope gets validated before backend work starts, and coordinate sprint planning and testing progress with engineering.",
    ],
  },
  {
    role: "Front End Developer",
    org: "Daya Dimensi Indonesia",
    domain: "HR Tech",
    type: "Full-time",
    location: "Jakarta, Indonesia",
    period: "Feb 2022 – Aug 2026",
    points: [
      "Built and maintained production features across enterprise HR, assessment, and learning platforms — EnGauge, Learning Hub, DASH SaaS, WISH, ACELENTS, and PortrAI among them.",
      "Built AI-driven assessment experiences and facial recognition, plus real-time communication modules over WebSocket.",
    ],
  },
  {
    role: "Project Manager & Full Stack Engineer",
    org: "Confidential client",
    type: "Freelance, concurrent",
    location: "Remote",
    period: "Nov 2025 – Aug 2026",
    points: [
      "Ran delivery end to end as both PM and full-stack engineer — turning business goals into scope, timeline, and a technical plan, with workstreams running in parallel.",
      "Built the assessment engine, secure auth, and automated PDF report generation; owned CI/CD and deployment.",
    ],
  },
  {
    role: "Senior Front End Developer",
    org: "IDE Asia",
    domain: "FinTech",
    type: "Contract, concurrent",
    location: "Jakarta, Indonesia",
    period: "Sep 2024 – Aug 2025",
    points: [
      "Came back as a Senior Front End Developer to integrate Vietnam eTax Payment, built to regional financial rules and security requirements.",
      "Worked with consulting and business teams so what we built matched what the business actually asked for.",
    ],
  },
  {
    role: "Front End Developer",
    org: "IDE Asia",
    domain: "FinTech",
    type: "Contract",
    location: "Jakarta, Indonesia",
    period: "Oct 2021 – May 2022",
    points: ["Built core UI for regional banking systems — BI-FAST interbank transfers and customer-facing retail banking among them."],
  },
];

/** The CV's skills section, word for word and in its order: one group per line. */
export const TOOLBOX = [
  {
    group: "Product",
    items: [
      "Product requirements (PRDs)",
      "User stories",
      "Acceptance criteria",
      "Epic decomposition",
      "Backlog and sprint planning",
      "Data modeling",
      "End-to-end prototyping",
      "Stakeholder management",
    ],
  },
  {
    group: "Front End",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "React Native", "Redux", "TanStack", "WebSocket", "Tailwind CSS", "Vite", "Playwright", "Jest", "Vitest"],
  },
  {
    group: "Back End & Data",
    items: ["Node.js", "Express", "NestJS", "Python", "PostgreSQL", "MySQL", "SQL", "Prisma", "Supabase"],
  },
  {
    group: "AI & Tools",
    items: [
      "Claude Code",
      "GitHub Copilot",
      "Codex",
      "Antigravity",
      "AI-assisted SDLC workflows",
      "Bun",
      "Docker",
      "GitHub Actions",
      "Jenkins",
      "AWS (EC2, S3)",
      "Vercel",
      "JIRA",
      "Confluence",
    ],
  },
  {
    group: "Languages",
    items: ["Indonesian (Native)", "English (Professional Working Proficiency)"],
  },
];

export const OFF_THE_CLOCK = [
  { name: "Los Angeles Lakers", src: "/assets/img/content/lakers.webp" },
  { name: "Golden State Warriors", src: "/assets/img/content/warriors.webp" },
  { name: "Real Madrid", src: "/assets/img/content/real-madrid.webp" },
  { name: "Dota 2", src: "/assets/img/content/dota-2.webp" },
];
