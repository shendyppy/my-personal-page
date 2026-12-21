import { Download, Github, Linkedin } from "lucide-react";

import { CopyEmail } from "@/components/atoms/CopyEmail";
import { IconLink } from "@/components/atoms/IconLink";
import { LocalTime, TimeGap } from "@/components/atoms/LocalTime";
import { LogoMark } from "@/components/atoms/LogoMark";
import { PencilLink } from "@/components/atoms/PencilLink";
import { CV_PATH, LINKS } from "@/content/site";

/** The contact block closes every page: one email, the CV, two profiles. */
export const SiteFooter = () => (
  <footer id="contact" className="mt-24 border-t border-line bg-band">
    <div className="container-page grid gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-end">
      <div>
        <p className="kicker mb-3">Contact</p>
        <h2 className="head text-5xl sm:text-7xl">Let&apos;s build the right thing.</h2>
        <p className="mt-4 max-w-md text-lg text-muted-foreground text-pretty">
          Open to Product Analyst roles, remote or anywhere. Hybrid product and engineering roles welcome too.
        </p>
        <div className="mt-6">
          <p className="text-2xl">
            <PencilLink href={`mailto:${LINKS.email}`}>{LINKS.email}</PencilLink>
          </p>
          <p className="mt-3">
            <CopyEmail email={LINKS.email} />
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-4 text-sm text-muted-foreground md:items-end md:text-right">
        <div className="flex gap-3">
          <IconLink href={CV_PATH} download label="Download CV" icon={<Download aria-hidden />} align="start" className="cv-pulse size-14 [--icon:1.5rem]" />
          <IconLink href={LINKS.linkedin} target="_blank" rel="noreferrer" label="LinkedIn" icon={<Linkedin aria-hidden />} tone="linkedin" className="size-14 [--icon:1.5rem]" />
          <IconLink href={LINKS.github} target="_blank" rel="noreferrer" label="GitHub" icon={<Github aria-hidden />} align="end" tone="github" className="size-14 [--icon:1.5rem]" />
        </div>
        <p>
          Jakarta, <LocalTime /> — <TimeGap />
        </p>
        <p className="flex items-center gap-2 md:justify-end">
          {/* The vector mark: npm run icons reads it from here. */}
          <span data-logo-mark>
            <LogoMark className="size-7" />
          </span>
          © {new Date().getFullYear()} Shendy Putra Perdana Yohansah
        </p>
      </div>
    </div>
  </footer>
);
