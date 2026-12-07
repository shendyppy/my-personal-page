import { SectionHead } from "@/components/atoms/SectionHead";
import { Timeline } from "@/components/organisms/Timeline";
import { EXPERIENCE } from "@/content/site";

/** The CV timeline, word for word, so the site and the PDF never disagree. */
export const Experience = () => (
  <section id="experience" className="overflow-x-clip border-t border-line">
    <div className="container-page py-20">
      <SectionHead kicker="Experience" title="From pixels to product.">
        Based in Jakarta; most of this work was done remotely.
      </SectionHead>
      <Timeline jobs={EXPERIENCE} />
    </div>
  </section>
);
