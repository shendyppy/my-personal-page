import Image from "next/image";
import Link from "next/link";

import { ReportFigure } from "@/components/atoms/ReportFigure";
import { KIND_LABEL, type Kind, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Each kind keeps one colour: the lead number and the tag. */
const KIND_TINT: Record<Kind, { num: string; tag: string }> = {
  product: { num: "text-violet", tag: "bg-surface text-violet ring-1 ring-violet/30" },
  engineering: { num: "text-teal", tag: "bg-surface text-teal ring-1 ring-teal/30" },
  side: { num: "text-rose", tag: "bg-surface text-rose ring-1 ring-rose/30" },
};

/**
 * One selected-work row, the same for every project: a thumbnail (the first
 * screenshot, or a small drawing for a project that can show no screens), the outcome, title and summary, then role, place and kind.
 */
export const ProjectRow = ({ project }: { project: Project }) => {
  const [lead] = project.metrics;
  const [shot] = project.shots;
  return (
    <li className="border-t border-line first:border-t-0">
      <Link
        href={`/projects/${project.slug}`}
        className="group -mx-5 grid gap-x-8 gap-y-5 rounded-3xl px-5 py-8 transition-colors duration-200 hover:bg-surface/70 focus-visible:bg-surface/70 sm:grid-cols-[14rem_1fr] lg:grid-cols-[16rem_1fr_13rem]"
      >
        <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
          {shot ? (
            <Image
              src={shot.src}
              alt=""
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 90vw"
              className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <ReportFigure />
          )}
        </div>
        <div>
          <p className="flex flex-wrap items-baseline gap-x-3">
            <span className={cn("head text-4xl", KIND_TINT[project.kind].num)}>{lead.value}</span>
            <span className="text-sm text-muted-foreground">{lead.label}</span>
          </p>
          <h3 className="head mt-2 text-3xl underline-offset-4 group-hover:underline group-focus-visible:underline">{project.title}</h3>
          <p className="mt-3 max-w-xl text-muted-foreground text-pretty">{project.summary}</p>
        </div>
        <p className="text-sm text-muted-foreground sm:col-start-2 lg:col-start-auto">
          <span className="block font-semibold text-foreground">{project.role}</span>
          <span className="block">{project.org}</span>
          <span className={cn("mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold", KIND_TINT[project.kind].tag)}>{KIND_LABEL[project.kind]} work</span>
        </p>
      </Link>
    </li>
  );
};
