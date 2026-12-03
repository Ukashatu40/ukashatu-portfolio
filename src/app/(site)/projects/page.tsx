import type { Metadata } from "next";
import { Suspense } from "react";

import { ProjectCatalogue } from "@/components/projects/ProjectCatalogue";
import { getCatalogue, parseFilter } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Backend, fintech and full-stack projects with their architecture, stack and the engineering decisions behind them.",
  // Filtered views (?category=, ?tech=) are the same catalogue; point search engines at one URL.
  alternates: { canonical: "/projects" },
};

/** Reads the filter from the URL inside the Suspense boundary, so the page shell stays static. */
async function Catalogue({ searchParams }: { searchParams: PageProps<"/projects">["searchParams"] }) {
  const [filter, catalogue] = await Promise.all([searchParams.then(parseFilter), getCatalogue()]);
  return <ProjectCatalogue filter={filter} catalogue={catalogue} />;
}

function CatalogueFallback() {
  return (
    <div aria-busy="true" role="status" className="space-y-6">
      <span className="sr-only">Loading projects</span>
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-10 w-36 shrink-0 rounded-control border border-line" />
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-96 rounded-card border border-line bg-surface" />
        ))}
      </div>
    </div>
  );
}

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const { projects } = await getCatalogue();
  return (
    <div className="page-container py-16 md:py-20">
      <header className="max-w-[48rem]">
        <h1 className="font-wide text-display font-semibold">Projects</h1>
        <p className="mt-4 text-body-lg text-ink-muted">
          {projects.length} projects, from double-entry ledgers and payment engines to full-stack products. Each case
          study shows the architecture, the stack and the decisions behind it. Work I did for employers is described
          without its code.
        </p>
      </header>

      <div className="mt-12">
        <Suspense fallback={<CatalogueFallback />}>
          <Catalogue searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
