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
      "Own end-to-end product definition for EngaugeMetrics, a full-scale revamp of the EnGauge assessment platform spanning assessment engine, item bank, test delivery, results reporting, licensing, and access control.",
      "Shape product scope, roadmap, participant journeys, and delivery priorities by evaluating what to retain, improve, or defer, and sequencing implementation across interconnected product areas.",
      "Validate scope upfront with interactive prototypes built directly in the frontend codebase (Vite, Bun) and an AI-assisted, spec-driven workflow with engineering; coordinate sprint planning and track implementation and testing progress.",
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
      "Developed and maintained production features across enterprise HR, assessment, and learning platforms, including EnGauge, Learning Hub, DASH SaaS, WISH, ACELENTS, and PortrAI.",
      "Built AI-driven assessment experiences, facial recognition capabilities, and real-time communication modules using WebSocket technologies.",
    ],
  },
  {
    role: "Project Manager & Full Stack Engineer",
    org: "Confidential client",
    type: "Freelance, concurrent",
    location: "Remote",
    period: "Nov 2025 – Aug 2026",
    points: [
      "Led end-to-end delivery as both Project Manager and Full Stack Engineer, turning business goals into scope, timeline, and technical plan across parallel workstreams.",
      "Built an assessment engine, secure authentication, and automated PDF report generation; owned CI/CD and deployment.",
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
      "Re-engaged as a Senior Front End Developer to integrate Vietnam eTax Payment in alignment with regional financial regulations and security requirements.",
      "Collaborated with consulting and business teams to ensure implementation aligned with business requirements.",
    ],
  },
  {
    role: "Front End Developer",
    org: "IDE Asia",
    domain: "FinTech",
    type: "Contract",
    location: "Jakarta, Indonesia",
    period: "Oct 2021 – May 2022",
    points: ["Developed core user interfaces for regional banking systems, including BI-FAST interbank transfer flows and customer-facing retail banking experiences."],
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
