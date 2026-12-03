import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CaseStudy, CaseStudySkeleton } from "@/components/projects/CaseStudy";
import { getCatalogue } from "@/lib/projects";

export async function generateStaticParams() {
  const { projects } = await getCatalogue();
  return projects.map((project) => ({ slug: project.slug }));
}

/** Metadata streams separately, so reading `params` here doesn't hold up navigation. */
export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const [{ slug }, catalogue] = await Promise.all([params, getCatalogue()]);
  const project = catalogue.getProject(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { type: "article", title: project.title, description: project.shortDescription },
  };
}

/** Reads the slug inside the Suspense boundary, so every link into this route shares one App Shell. */
async function ProjectContent({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const [{ slug }, catalogue] = await Promise.all([params, getCatalogue()]);
  const project = catalogue.getProject(slug);
  if (!project) notFound();
  return <CaseStudy project={project} catalogue={catalogue} />;
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
