import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

import { Flowchart } from "@/components/organisms/Flowchart";
import { ShotZoom } from "@/components/organisms/ShotZoom";
import { StepList } from "@/components/organisms/StepList";
import { KIND_LABEL, type Project } from "@/content/projects";

type CaseStudyProps = { project: Project; prev: Project; next: Project };

const H2 = "head text-4xl";

/** The three-minute test: problem, the flow in order, ownership highlights, the lesson, then proof. */
export const CaseStudy = ({ project, prev, next }: CaseStudyProps) => (
  <article className="container-page pt-10 pb-8">
    <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
      <ArrowLeft aria-hidden className="size-4" /> All work
    </Link>

    <header className="mt-8 max-w-4xl">
      <h1 className="head text-[clamp(2.25rem,10.5vw,6rem)] break-words">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-xl text-pretty sm:text-2xl">{project.summary}</p>
    </header>

    <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
      {[
        ["Role", project.role],
        ["Where", project.org],
        ["When", project.period],
        ["Domain", project.domain],
        ["Type", `${KIND_LABEL[project.kind]} work`],
      ].map(([term, value]) => (
        <div key={term} className="bg-surface px-4 py-3 last:col-span-2 lg:last:col-span-1">
          <dt className="text-sm text-muted-foreground">{term}</dt>
          <dd className="mt-0.5 font-semibold">{value}</dd>
        </div>
      ))}
    </dl>

    <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_18rem]">
      <div className="max-w-2xl">
        <section>
          <h2 className={H2}>The problem</h2>
          <p className="mt-4 text-lg text-pretty">{project.problem}</p>
        </section>

        <section className="mt-16">
          <h2 className={`${H2} mb-8`}>What I did</h2>
          <StepList steps={project.steps} />
        </section>

        {project.flow && (
          <section className="mt-16">
            <h2 className={`${H2} mb-6`}>The flow</h2>
            <div className="rounded-2xl border border-line bg-surface p-4">
              <Flowchart chart={project.flow.chart} label={project.flow.label} />
            </div>
          </section>
        )}

        <section className="mt-16">
          <h2 className={H2}>What I learned</h2>
          <p className="mt-4 text-lg text-pretty">{project.learned}</p>
        </section>
      </div>

      <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
        <dl className="space-y-0">
          {project.highlights.map((h) => (
            <div key={h.label} className="border-t-[1.5px] border-line py-4">
              <dt className="text-base font-bold text-foreground">{h.label}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">{h.detail}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t-[1.5px] border-line pt-4">
          <h2 className="text-base font-bold text-foreground">Toolkit</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">{project.stack.join(", ")}</p>
        </div>
      </aside>
    </div>

    {project.note && (
      <p className="mt-16 flex max-w-2xl gap-3 rounded-2xl border-[1.5px] border-dashed border-line p-5 text-muted-foreground">
        <Lock aria-hidden className="mt-1 size-4 shrink-0" />
        {project.note}
      </p>
    )}

    {project.shots.length > 0 && (
      <section className="mt-16">
        <h2 className={`${H2} mb-6`}>Screens</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {project.shots.map((s) => (
            <figure key={s.src} className="rounded-2xl border border-line bg-surface p-2">
              <ShotZoom shot={s} />
              <figcaption className="px-1 pt-3 pb-1 text-sm text-muted-foreground">{s.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    )}

    <nav aria-label="More work" className="mt-20 grid overflow-hidden rounded-3xl border border-line sm:grid-cols-2">
      <Link href={`/projects/${prev.slug}`} className="border-b border-line p-5 hover:bg-surface sm:border-r sm:border-b-0">
        <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          <ArrowLeft aria-hidden className="size-4" /> Previous
        </span>
        <span className="mt-1 block text-xl font-bold">{prev.title}</span>
      </Link>
      <Link href={`/projects/${next.slug}`} className="p-5 hover:bg-surface sm:text-right">
        <span className="text-sm text-muted-foreground">Next</span>
        <span className="mt-1 block text-xl font-bold">{next.title}</span>
      </Link>
    </nav>
  </article>
);
