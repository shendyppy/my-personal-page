import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudy } from "@/components/templates/CaseStudy";
import { PROJECTS, projectBySlug } from "@/content/projects";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Params) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();

  const i = PROJECTS.indexOf(project);
  const n = PROJECTS.length;
  return <CaseStudy project={project} prev={PROJECTS[(i - 1 + n) % n]} next={PROJECTS[(i + 1) % n]} />;
}
