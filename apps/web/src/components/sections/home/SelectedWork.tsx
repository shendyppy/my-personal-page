import { SectionHead } from "@/components/atoms/SectionHead";
import { ProjectRow } from "@/components/molecules/ProjectRow";
import { PROJECTS } from "@/content/projects";

/** The thirty-second test: every row states an outcome; the first one is the product work. */
export const SelectedWork = () => (
  <section id="work" className="border-t border-line bg-band">
    <div className="container-page py-20">
      <SectionHead kicker="Selected work" title="Product work up front, engineering underneath.">
        Each row opens a case study.
      </SectionHead>
      <ul className="mt-6">
        {PROJECTS.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">
        Also built: a personal branding website, a wedding invitation with an RSVP and guest dashboard, and a Java Spring
        Boot + React Native banking practice app.
      </p>
    </div>
  </section>
);
