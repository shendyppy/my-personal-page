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
      "Own product definition for EngaugeMetrics, a full revamp of the EnGauge assessment platform.",
      "Translated complex requirements across assessment, reporting, licensing, and access control into structured PRDs, user stories, and engineering-ready tasks.",
      "Established an AI-assisted, spec-driven workflow and built interactive prototypes for key user flows so engineering could validate scope alongside backend development.",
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
      "Built and maintained production interfaces across enterprise HR Tech products for assessment, learning, career discovery, talent analytics, and AI: EnGauge, Learning Hub, DASH SaaS, WISH, ACELENTS, and PortrAI.",
      "Built AI-driven assessment flows, facial recognition features, and real-time communication modules over WebSocket.",
    ],
  },
  {
    role: "Project Manager & Full Stack Engineer",
    org: "Confidential client",
    type: "Freelance",
    location: "Remote",
    period: "Nov 2025 – Aug 2026",
    points: [
      "Combined project management and full-stack engineering responsibilities to deliver an end-to-end assessment platform.",
      "Built an assessment engine, secure authentication, and automated PDF reports; owned CI/CD.",
    ],
  },
  {
    role: "Senior Front End Developer",
    org: "IDE Asia",
    domain: "FinTech",
    type: "Contract",
    location: "Jakarta, Indonesia",
    period: "Sep 2024 – Aug 2025",
    points: [
      "Rehired at senior level; integrated Vietnam eTax Payment under regional financial regulation.",
      "Worked with Deloitte consulting teams to align the build with business requirements.",
    ],
  },
  {
    role: "Front End Developer",
    org: "IDE Asia",
    domain: "FinTech",
    type: "Contract",
    location: "Jakarta, Indonesia",
    period: "Oct 2021 – May 2022",
    points: ["Built core UI for regional digital banking, including BI-FAST interbank transfers and everyday retail banking workflows."],
  },
];

/** The CV's skills section, word for word and in its order: one group per line. */
export const TOOLBOX = [
  {
    group: "Product",
    items: [
      "PRD writing",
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
      "AI agent workflows for SDLC",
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
    items: ["Indonesian (native)", "English (professional working proficiency)"],
  },
];

export const OFF_THE_CLOCK = [
  { name: "Los Angeles Lakers", src: "/assets/img/content/lakers.webp" },
  { name: "Golden State Warriors", src: "/assets/img/content/warriors.webp" },
  { name: "Real Madrid", src: "/assets/img/content/real-madrid.webp" },
  { name: "Dota 2", src: "/assets/img/content/dota-2.webp" },
];
