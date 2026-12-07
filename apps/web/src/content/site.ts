/** Everything the home page says about Shendy. Keep it word for word with the CV. */

export const CV_PATH = "/assets/CV_Shendy Putra Perdana Yohansah.pdf";

export const LINKS = {
  email: "shendyppy@gmail.com",
  linkedin: "https://www.linkedin.com/in/shendyppy/",
  github: "https://github.com/shendyppy",
  instagram: "https://www.instagram.com/shendyppy/",
};

export const STATS = [
  { value: "4+", label: "years shipping production software" },
  { value: "80+", label: "features shipped in HR Tech" },
  { value: "300", label: "user stories specced in ~3 weeks" },
];

export type Job = {
  role: string;
  org: string;
  /** Left out where it would identify a client who asked not to be named. */
  domain?: string;
  type: string;
  /** Where the work was based, as the CV says it (most of it was remote; the Experience section says so). */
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
      "Broke the platform down into 15 epics, 300 user stories and 121 engineering tasks in about 3 weeks.",
      "Cut spec preparation from a full sprint to a few days per epic with an AI-assisted, spec-driven workflow.",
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
      "Delivered 80+ production features across HR, assessment and learning platforms: EnGauge, Learning Hub, DASH SaaS, WISH, ACELENTS and PortrAI.",
      "Built AI-driven assessment flows, facial recognition features and real-time communication modules over WebSocket.",
    ],
  },
  {
    role: "Project Manager & Full Stack Engineer",
    org: "Confidential client",
    type: "Freelance",
    location: "Remote",
    period: "Nov 2025 – Aug 2026",
    points: [
      "Led end-to-end delivery as both Project Manager and Full Stack Engineer.",
      "Built an assessment engine, secure authentication and automated PDF reports; owned CI/CD.",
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
    points: ["Built core UI for regional banking, including BI-FAST transfers, and 20+ retail banking features."],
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
