/** Selected work. Order here is the order on the home page. */

export type Kind = "product" | "engineering" | "side";

export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  kind: Kind;
  title: string;
  org: string;
  role: string;
  period: string;
  domain: string;
  /** One line for the card: what it is and what changed. */
  summary: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  problem: string;
  /** The flow: what I did, in order. */
  steps: { title: string; body: string }[];
  /** Optional Mermaid flowchart drawn under the steps. */
  flow?: { label: string; chart: string };
  learned: string;
  shots: Shot[];
  /** Shown on masked case studies instead of screenshots. */
  note?: string;
};

const shot = (src: string, alt: string, width = 1280, height = 720): Shot => ({ src, alt, width, height });

export const PROJECTS: Project[] = [
  {
    slug: "engaugemetrics",
    kind: "product",
    title: "EngaugeMetrics",
    org: "Daya Dimensi Indonesia",
    role: "Product Analyst",
    period: "Sep 2026 – Present",
    domain: "HR Tech, Assessment",
    summary:
      "Defined the full revamp of an assessment platform, from brief to sprint-ready engineering tasks in about 3 weeks.",
    metrics: [
      { value: "15", label: "epics" },
      { value: "300", label: "user stories" },
      { value: "121", label: "engineering tasks" },
      { value: "~3 wks", label: "from brief to backlog" },
    ],
    stack: ["PRDs", "Acceptance criteria", "Data model", "Claude Code", "Vite", "Bun"],
    problem:
      "EnGauge was an existing assessment platform. The revamp rebuilt its core areas together (assessment engine, item bank, test delivery, results reporting, licensing and access control), so the specs had to agree with each other from the first day.",
    steps: [
      {
        title: "Frame the revamp",
        body: "Set up the roadmap and tracker: what carries over from the old platform, what is deferred, and which area lands first so the others can build on it.",
      },
      {
        title: "Map who can do what",
        body: "Wrote the role and access guide: 10 roles across platform, organisation and workspace level, so every story answers 'who can do this?' the same way.",
      },
      {
        title: "Trace the participant journey",
        body: "Walked the technical flow from invitation link to scored answer sheet, including the states a participant can get stuck in: a closed request, a finished test, a stopped session.",
      },
      {
        title: "Break it down",
        body: "Split the platform into 15 epics, 300 user stories with acceptance criteria and 121 engineering tasks for the first handover backlog.",
      },
      {
        title: "Prototype the risky flows",
        body: "Built clickable prototypes of sign-in (9 states, from wrong password to an expired invite), the answer sheet, the form builder and the console, so stakeholders tried the scope while the backend was still being built.",
      },
      {
        title: "Run the sprints",
        body: "Planned four two-week sprints and tracked them in a live tracker and a testing report.",
      },
    ],
    flow: {
      label: "Participant journey: invitation link, checks, answer sheet, submit and scoring, with the states where a participant stops.",
      chart: `
flowchart TD
          A[Invitation link] --> B{Request open?}
          B -- no --> X[Closed request]
          B -- yes --> C{Already finished?}
          C -- yes --> Y[Finished test]
          C -- no --> D[Consent] --> E[Device check] --> F[Answer sheet]
          F -- session stopped --> G[Restart] --> F
          F --> H[Submit] --> I[Scoring]
      `,
    },
    learned:
      "Moving drafting and breakdown into an AI-assisted, spec-driven workflow cut spec preparation from a full sprint for a handful of stories to a few days per complete epic. The time saved went into the part AI cannot do: deciding what the product should not do.",
    shots: [
      shot("/assets/img/projects/engaugemetrics/signin-builder.webp", "Form builder for a test component", 1240, 920),
      shot("/assets/img/projects/engaugemetrics/signin-test-design.webp", "A published test design", 1240, 920),
      shot("/assets/img/projects/engaugemetrics/signin-item-bank.webp", "Item bank with twelve items", 1240, 920),
    ],
    note: "Each screen pairs the EnGauge sign-in prototype with one tool, all with sample data. The production product and the specs stay internal to Daya Dimensi Indonesia.",
  },
  {
    slug: "hr-tech-suite",
    kind: "engineering",
    title: "HR Tech suite",
    org: "Daya Dimensi Indonesia",
    role: "Front End Developer",
    period: "Feb 2022 – Aug 2026",
    domain: "HR Tech: assessment, learning, talent and AI",
    summary:
      "Frontends for six HR Tech apps: assessment, learning, career discovery, talent analytics and AI.",
    metrics: [
      { value: "80+", label: "features in production" },
      { value: "6", label: "products" },
      { value: "4.5 yrs", label: "on the suite" },
    ],
    stack: ["React", "TypeScript", "Redux", "Ant Design", "Firebase", "WebSocket", "Vite"],
    problem:
      "Daya Dimensi Indonesia is an HR consultancy: leadership assessment, talent management and workforce development. Its consultants evaluate thousands of candidates a year, and the firm keeps turning that know-how into software, first as tools for its own consultants, then as products clients run themselves. I built the frontend of that suite for four and a half years as it grew.",
    steps: [
      {
        title: "Assessment: EnGauge",
        body: "The core of the suite: test delivery for participants and a CMS where consultants build tests, manage clients and read reports. I revamped its UI and refactored the codebase so it could keep growing.",
      },
      { title: "Learning: Learning Hub", body: "Released alongside EnGauge: learning paths, modules and quizzes for client employees." },
      {
        title: "Assessment as a service: DASH SaaS",
        body: "EnGauge's tests as SaaS, with video conferencing built in so assessors run sessions live. I helped start it as a new project on a fresh codebase.",
      },
      {
        title: "Career discovery: WISH",
        body: "ACELENTS for Education: career discovery for students, parents and schools, with an AI agent and a payment gateway.",
      },
      {
        title: "Talent: ACELENTS",
        body: "A SaaS platform for assessment and recruitment that connects employee data for succession planning and development-gap analysis.",
      },
      { title: "AI: PortrAI", body: "An AI-driven assessment platform." },
      {
        title: "Across all of them",
        body: "Facial recognition, real-time modules over WebSocket, video conferencing and dynamic org charts, with planning and quality reviews every cycle.",
      },
    ],
    learned:
      "Shipping into a live enterprise suite taught me to design components that survive years of iteration, and that most bugs I fixed were questions nobody had asked during planning. That is what pulled me toward product.",
    shots: [
      shot("/assets/img/projects/engauge/participant-1.webp", "EnGauge test screen"),
      shot("/assets/img/projects/portrAI/home-participant-3.webp", "PortrAI home", 1512, 982),
      shot("/assets/img/projects/dash-saas/participant-1.webp", "DASH SaaS participant view", 1440, 1042),
      shot("/assets/img/projects/acelents/cms-1.webp", "ACELENTS CMS dashboard", 1280, 2028),
    ],
  },
  {
    slug: "assessment-platform-japan",
    kind: "product",
    title: "Assessment platform for a client in Japan",
    org: "Freelance, confidential client",
    role: "Project Manager & Full Stack Engineer",
    period: "Nov 2025 – Aug 2026",
    domain: "Confidential",
    summary:
      "Two hats, one delivery: turned business goals into scope and timeline, then built the assessment engine, auth and PDF reports myself.",
    metrics: [
      { value: "2 roles", label: "PM and engineer" },
      { value: "Released", label: "to production" },
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Gotenberg", "Vercel", "GitHub Projects"],
    problem:
      "A client in Japan needed its administration and assessments online, across several workstreams that had to move in parallel with a small team.",
    steps: [
      { title: "Scope and plan", body: "Turned business goals into scope, milestones and a technical plan, tracked on a GitHub Projects roadmap." },
      { title: "Design the flows", body: "Mapped the business flow and the workflow automation before writing code." },
      { title: "Build the core", body: "Assessment engine, secure authentication and automated PDF report generation." },
      { title: "Ship and run it", body: "Owned CI/CD, environments, deployment and error logging." },
    ],
    learned:
      "Holding both roles made every trade-off visible: a scope cut I agreed to as PM was a week I got back as the engineer. It is the clearest lesson I have on why specs matter.",
    shots: [],
    note: "The client asked not to be named, so this case study shows no screens and no names.",
  },
  {
    slug: "uob-infinity",
    kind: "engineering",
    title: "UOB Infinity",
    org: "IDE Asia",
    role: "Front End Developer → Senior",
    period: "Oct 2021 – Aug 2025",
    domain: "FinTech, Corporate banking",
    summary: "BI-FAST interbank transfers for Indonesia and eTax payment for Vietnam, plus the everyday retail banking features around them.",
    metrics: [
      { value: "20+", label: "banking features" },
      { value: "2", label: "markets: ID and VN" },
      { value: "Rehired", label: "at senior level" },
    ],
    stack: ["React", "JavaScript", "Redux", "Material UI", "Jest", "Jenkins", "Sonar"],
    problem:
      "Cross-border banking features had to meet strict quality, security and regulatory bars in each market, with consulting teams and the bank aligning requirements.",
    steps: [
      { title: "BI-FAST (Indonesia)", body: "Core UI for interbank transfers, single and bulk." },
      { title: "eTax (Vietnam)", body: "Tax payment flows built to regional financial regulation, with Deloitte consulting teams." },
      { title: "Quality gates", body: "Every change through Jenkins pipelines, Sonar gates and Jest coverage." },
    ],
    learned:
      "In banking every edge case is a real transaction. Tests and reviews stop being optional and become the way to move fast safely.",
    shots: [
      shot("/assets/img/projects/uob-infinity/uob-indonesia.webp", "UOB Infinity Indonesia", 1919, 907),
      shot("/assets/img/projects/uob-infinity/uob-vietnam.webp", "UOB Infinity Vietnam", 1895, 908),
    ],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const KIND_LABEL: Record<Kind, string> = {
  product: "Product",
  engineering: "Engineering",
  side: "Side project",
};
