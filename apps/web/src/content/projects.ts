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
  /** One line for the card: what it is and the contribution. */
  summary: string;
  /** Short label describing the nature of the contribution on the Selected Work card. */
  focus: string;
  /** Ownership, system scope, and workflow highlights for the case study aside. */
  highlights: { label: string; detail: string }[];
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
      "Defined the end-to-end product architecture, access model, and engineering-ready specifications for a full assessment platform revamp.",
    focus: "Product definition & prototyping",
    highlights: [
      {
        label: "Ownership",
        detail: "End-to-end product definition for the revamp, from roadmap framing to engineering handover.",
      },
      {
        label: "System scope",
        detail: "Aligned specs across assessment engine, item bank, test delivery, reporting, licensing, and access control.",
      },
      {
        label: "Workflow",
        detail: "Paired an AI-assisted spec workflow with clickable frontend prototypes to validate risky flows early.",
      },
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
        body: "Defined the role and access guide across platform, organisation, and workspace levels so every story answers 'who can do this?' the same way.",
      },
      {
        title: "Trace the participant journey",
        body: "Walked the technical flow from invitation link to scored answer sheet, including the states a participant can get stuck in: a closed request, a finished test, a stopped session.",
      },
      {
        title: "Break it down",
        body: "Decomposed the platform into cohesive epics, user stories with testable acceptance criteria, and engineering tasks ready for implementation handover.",
      },
      {
        title: "Prototype the risky flows",
        body: "Built clickable prototypes of sign-in edge states (from wrong password to an expired invite), the answer sheet, the form builder, and the console, so stakeholders could validate the scope while the backend was still being built.",
      },
      {
        title: "Run the sprints",
        body: "Planned initial two-week sprint cycles and tracked delivery through a live tracker and a testing report.",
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
      "Moving specification drafting and decomposition into an AI-assisted, spec-driven workflow removed repetitive overhead from documentation. That freed up time for the part AI cannot do: clarifying ambiguous business rules and deciding what the product should not build.",
    shots: [
      shot("/assets/img/projects/engaugemetrics/signin-builder.webp", "Form builder for a test component", 1240, 920),
      shot("/assets/img/projects/engaugemetrics/signin-test-design.webp", "A published test design", 1240, 920),
      shot("/assets/img/projects/engaugemetrics/signin-item-bank.webp", "Item bank prototype with sample items", 1240, 920),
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
      "Frontend architecture and production delivery across enterprise HR Tech products for assessment, learning, career discovery, talent analytics, and AI.",
    focus: "Frontend architecture & suite delivery",
    highlights: [
      {
        label: "Products",
        detail: "Built and maintained production interfaces across EnGauge, Learning Hub, DASH SaaS, WISH, ACELENTS, and PortrAI.",
      },
      {
        label: "Technical depth",
        detail: "Delivered real-time WebSocket modules, live video assessment sessions, facial recognition, and dynamic org charts.",
      },
      {
        label: "Product shift",
        detail: "Tracing production bugs back to planning gaps directly shaped my move into product definition.",
      },
    ],
    stack: ["React", "TypeScript", "Redux", "Ant Design", "Firebase", "WebSocket", "Vite"],
    problem:
      "Daya Dimensi Indonesia is an HR consultancy focused on leadership assessment, talent management, and workforce development. As the firm turned its consulting methodology into software—first as tools for its own consultants, then as self-serve client products—I worked on the frontend across that suite as it grew.",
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
      "Shipping into a live enterprise suite taught me to design components that survive ongoing iteration, and that most bugs I fixed were questions nobody had asked during planning. That is what pulled me toward product.",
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
      "Combined project management and full-stack engineering responsibilities to take an assessment platform from business scope to production.",
    focus: "Project management & full-stack delivery",
    highlights: [
      {
        label: "Dual ownership",
        detail: "Balanced product scoping and milestone planning with hands-on full-stack implementation.",
      },
      {
        label: "Core system",
        detail: "Built the assessment engine, authentication flows, and automated PDF reporting pipeline.",
      },
      {
        label: "Operations",
        detail: "Owned deployment environments, CI/CD pipelines, and production error logging.",
      },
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
      "Holding both roles made every trade-off visible: a scope cut I agreed to as PM meant direct time saved in engineering. It is the clearest lesson I have on why specs matter.",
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
    summary: "Contributed to core digital banking and cross-border payment experiences, including BI-FAST transfers in Indonesia and eTax payment in Vietnam.",
    focus: "Regional FinTech frontend",
    highlights: [
      {
        label: "Regional scope",
        detail: "Built Indonesia BI-FAST interbank transfer flows and Vietnam eTax payment experiences for corporate banking.",
      },
      {
        label: "Stakeholder alignment",
        detail: "Worked alongside Deloitte consulting teams and bank stakeholders to satisfy local regulatory rules.",
      },
      {
        label: "Quality discipline",
        detail: "Enforced release standards through Jenkins pipelines, Sonar quality gates, and Jest test coverage.",
      },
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
