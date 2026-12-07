import { Download, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { IconLink } from "@/components/atoms/IconLink";
import { HeroTitle } from "@/components/organisms/HeroTitle";
import { SpecMachine } from "@/components/organisms/spec-machine/SpecMachine";
import { CV_PATH, LINKS, STATS } from "@/content/site";

const STAT_TINT = ["text-violet", "text-accent", "text-teal"];

/**
 * The five-second test in plain HTML on the left, with the three numbers that sell it; the spec machine, big, on the
 * right, whose parts tell how I work. On large screens all of it fills the first screen, centred in it.
 */
export const Hero = () => (
  <section className="flex flex-col justify-center overflow-x-clip lg:min-h-[calc(100svh-var(--header-h))]">
    <div className="container-page py-8 sm:py-12 lg:py-4">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <p className="kicker">Hi, I&apos;m Shendy</p>
          <div className="mt-4">
            <HeroTitle />
          </div>
          <p className="mt-5 max-w-xl text-xl text-pretty">
            I turn fuzzy requests into specs engineers can ship, and I still build the frontend.
          </p>
          <p className="mt-3 max-w-xl text-muted-foreground text-pretty">
            After building HR Tech and FinTech apps, I now own product definition for an assessment
            platform revamp, from PRD and data model to sprint-ready stories. Poke the machine, or read{" "}
            <Link href="/notes/ai-spec-workflow" className="font-semibold text-accent underline underline-offset-4">
              how the workflow runs
            </Link>
            .
          </p>
          <dl className="mt-5 grid max-w-xl grid-cols-3 gap-4">
            {STATS.map((s, i) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1 border-l-2 border-line pl-3">
                <dt className="text-xs text-muted-foreground text-pretty">{s.label}</dt>
                <dd className={`head text-3xl ${STAT_TINT[i]}`}>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex items-center gap-2.5">
            <IconLink href={CV_PATH} download label="Download CV" icon={<Download aria-hidden />} align="start" />
            <IconLink href={`mailto:${LINKS.email}`} label="Email me" icon={<Mail aria-hidden />} tone="white" />
            <IconLink href={LINKS.linkedin} target="_blank" rel="noreferrer" label="LinkedIn" icon={<Linkedin aria-hidden />} tone="linkedin" />
            <p className="ml-3 text-sm text-muted-foreground text-pretty">Open to Product Analyst roles, remote or anywhere.</p>
          </div>
        </div>

        {/* How I work: the real breakdown of the platform revamp, told by the machine's parts. */}
        <div id="how" className="scroll-mt-24">
          <SpecMachine />
        </div>
      </div>

    </div>
  </section>
);
