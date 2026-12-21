import { Download, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { IconLink } from "@/components/atoms/IconLink";
import { HeroTitle } from "@/components/organisms/HeroTitle";
import { SpecMachine } from "@/components/organisms/spec-machine/SpecMachine";
import { CV_PATH, FOCUS_AREAS, LINKS } from "@/content/site";

const FOCUS_TINT = ["text-violet", "text-accent", "text-teal"];

/**
 * The five-second test in plain HTML on the left, with three core capability areas; the spec machine, big, on the
 * right, whose parts tell how I work. On large screens all of it fills the first screen, centred in it.
 */
export const Hero = () => (
  <section className="flex flex-col justify-center overflow-x-clip lg:min-h-[calc(100svh-var(--header-h))]">
    <div className="container-page py-8 sm:py-12 lg:py-4">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <p className="kicker hero-in">
            Hi, I&apos;m Shendy{" "}
            <span aria-hidden className="hero-wave">
              👋
            </span>
          </p>
          <div className="hero-in mt-4 [animation-delay:80ms]">
            <HeroTitle />
          </div>
          <p className="hero-in mt-5 max-w-xl text-xl text-pretty [animation-delay:160ms]">
            I turn fuzzy requests into specs engineers can ship, and I still build the frontend.
          </p>
          <p className="hero-in mt-3 max-w-xl text-muted-foreground text-pretty [animation-delay:240ms]">
            After years building HR Tech and FinTech apps, I now own product definition for an assessment
            platform revamp — from PRD and data model to stories ready for a sprint. Poke the machine, or read{" "}
            <Link href="/notes/ai-spec-workflow" className="font-semibold text-accent underline underline-offset-4">
              how the workflow runs
            </Link>
            .
          </p>
          <dl className="hero-in mt-6 grid max-w-xl grid-cols-1 gap-4 [animation-delay:320ms] sm:grid-cols-3">
            {FOCUS_AREAS.map((area, i) => (
              <div
                key={area.title}
                className="flex flex-col gap-1 border-l-2 border-line pl-3 transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-1"
              >
                <dt className={`text-sm font-bold leading-snug ${FOCUS_TINT[i]}`}>{area.title}</dt>
                <dd className="text-xs leading-relaxed text-muted-foreground text-pretty">{area.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="hero-in mt-6 flex items-center gap-2.5 [animation-delay:400ms]">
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
