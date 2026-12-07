/** The EngaugeMetrics breakdown, step by step. Numbers match the CV. */

export const DOMAINS = [
  "Assessment engine",
  "Item bank",
  "Test delivery",
  "Results reporting",
  "Licensing",
  "Access control",
];

export const STEPS = [
  {
    count: 1,
    unit: "idea",
    title: "It starts as one sentence",
    body: "A platform with years of features behind it, and a request that fits on a sticky note.",
  },
  {
    count: DOMAINS.length,
    unit: "domains",
    title: "Find the seams",
    body: "Split the platform where it can be owned, specced and shipped on its own.",
  },
  {
    count: 15,
    unit: "epics",
    title: "Shape the epics",
    body: "Each epic is a slice one team can finish, with its own PRD and data model.",
  },
  {
    count: 300,
    unit: "user stories",
    title: "Write the stories",
    body: "Every story carries acceptance criteria a tester can check. Drafted in an AI-assisted, spec-driven workflow; every line reviewed by me.",
  },
  {
    count: 121,
    unit: "tasks",
    title: "Hand it to engineering",
    body: "Sprint-ready tasks in about 3 weeks. Then I prototype the risky flows alongside the backend work.",
  },
];
