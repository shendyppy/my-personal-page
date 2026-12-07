import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Flowchart } from "@/components/organisms/Flowchart";
import { StepList } from "@/components/organisms/StepList";

export const metadata: Metadata = {
  title: "The AI-assisted spec workflow",
  description: "How a raw request becomes sprint-ready tasks in days: where AI drafts, where I decide, and Speq, the docs hub, CLI and AI skills built for it.",
};

const CHART = `
flowchart TD
  R[Raw request: chat, meeting notes, a document] --> I[Interview: multiple-choice questions on the problem, roles, screen states and rules]
  I --> B[Product brief] --> P[PRD]
  P --> S[User stories with acceptance criteria]
  S --> U[Clickable prototype]
  U -- review --> S
  S --> T[Engineering tasks]
  T --> K[Tickets on the board]
  K --> D[Build, each task with its own context]
  D --> Q[Testing report]
  C[A rule or criterion changes] --> M[Impact check: which tasks and tickets reopen]
  M --> T
`;

const STEPS = [
  ["Interview before writing", "The AI reads the raw request and asks me multiple-choice questions until the problem, the roles and the rules are pinned down. Nothing is drafted on a guess."],
  ["Draft in layers", "Brief, then PRD, then stories with acceptance criteria, then tasks. Each layer is drafted by AI from the one above and reviewed by me before the next starts."],
  ["Prototype the risky parts", "Flows that could change scope get a clickable prototype. Review feeds back into the stories, not into a slide."],
  ["Keep specs and tickets in step", "Tasks become tickets. When a rule changes, an impact check lists the tasks and tickets it touches, so nothing ships against an old rule."],
] as const;

const TOOLING = [
  {
    title: "The docs hub",
    tone: "text-violet",
    body: "One specs repository per product, versioned in Git: briefs, PRDs, stories with numbered acceptance criteria and business rules, engineering tasks and decision records, all Markdown with an llms.txt map so an AI can find its way. The web app reads them, links each prototype, and a development status page rolls every task's status up to its story.",
  },
  {
    title: "The CLI",
    tone: "text-teal",
    items: [
      ["speq clone · pull · push", "specs move like code; GitHub decides who may push"],
      ["speq context", "the files an epic, story or task depends on, handed to the engineer or the AI before building"],
      ["speq impact", "what a changed criterion or rule touches: tasks to reopen, tickets, tests"],
      ["speq ui get · personas · design", "a prototype screen, its personas and its design guide, read from a link"],
    ],
  },
  {
    title: "The skills",
    tone: "text-rose",
    items: [
      ["interview", "a raw request becomes multiple-choice questions, then a brief or PRD"],
      ["write", "brief to PRD to stories to tasks, every claim traced to a source"],
      ["impact", "runs the impact check before a rule changes"],
      ["ui design · flow", "prototype screens per persona and state, reviewed, then exported"],
      ["board", "tickets from the documents; a task is claimed before anyone starts it"],
    ],
  },
] as const;

export default function AiSpecWorkflow() {
  return (
    <article className="container-page pt-10 pb-20">
      <Link href="/#how" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden className="size-4" /> How I work
      </Link>
      <header className="mt-8 max-w-4xl">
        <h1 className="head text-5xl sm:text-7xl">The AI-assisted spec workflow</h1>
        <p className="mt-5 max-w-2xl text-xl text-pretty">
          How a raw request becomes sprint-ready tasks in days instead of a sprint. AI does the drafting; I do the
          deciding.
        </p>
      </header>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="rounded-2xl border border-line bg-surface p-4 lg:sticky lg:top-24">
          <Flowchart chart={CHART} label="From raw request to interview, brief, PRD, stories, prototype, tasks, tickets, build and testing, with an impact check when a rule changes." />
        </div>
        <StepList steps={STEPS.map(([title, body]) => ({ title, body }))} />
      </div>

      <section className="mt-24">
        <p className="kicker mb-3">The tooling</p>
        <h2 className="head max-w-3xl text-4xl sm:text-5xl">Speq: a docs hub we built for it</h2>
        <p className="mt-5 max-w-2xl text-lg text-pretty">
          The workflow does not live in chat windows. Together with the engineers on the team I built Speq: a home for
          the specs, a command line to move them, and AI skills that know their format. Engineers pull a task&apos;s
          context the way they pull code, and a changed rule shows what it breaks before anyone ships against it.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TOOLING.map((part) => (
            <div key={part.title} className="rounded-3xl border border-line bg-surface p-6">
              <h3 className={`head text-2xl ${part.tone}`}>{part.title}</h3>
              {"body" in part ? (
                <p className="mt-3 text-muted-foreground text-pretty">{part.body}</p>
              ) : (
                <dl className="mt-3 space-y-3">
                  {part.items.map(([name, what]) => (
                    <div key={name}>
                      <dt className="font-mono text-sm font-semibold">{name}</dt>
                      <dd className="text-muted-foreground text-pretty">{what}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          ))}
        </div>
      </section>

      <p className="mt-14 max-w-2xl text-lg text-pretty">
        It is how the EngaugeMetrics revamp got to 15 epics, 300 stories and 121 tasks in about three weeks.{" "}
        <Link href="/projects/engaugemetrics" className="font-semibold text-accent underline underline-offset-4">
          Read the case study
        </Link>
        .
      </p>
    </article>
  );
}
