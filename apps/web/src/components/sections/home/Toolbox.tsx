import { SectionHead } from "@/components/atoms/SectionHead";
import { ToolSwitch } from "@/components/organisms/ToolSwitch";
import { TOOLBOX } from "@/content/site";

/** The CV skill groups, product skills first, one group at a time as the page scrolls. No ratings. */
export const Toolbox = () => (
  <section id="toolbox" className="border-t border-line">
    <ToolSwitch groups={TOOLBOX} head={<SectionHead kicker="Toolbox" title="What I reach for." />} />
  </section>
);
