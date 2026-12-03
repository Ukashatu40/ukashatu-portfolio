import { ArrowRight } from "lucide-react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getCatalogue } from "@/lib/projects";

/** Home-page teaser: the first three featured projects and a way into the full catalogue. */
export async function SelectedWork() {
  const catalogue = await getCatalogue();
  const projects = catalogue.projects;
  const featured = catalogue.featured().slice(0, 3);
  const [lead, ...rest] = featured;
  if (!lead) return null;

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line">
      <div className="page-container py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[40rem]">
            <h2 id="work-title" className="font-semiwide text-h2 font-semibold">
              Selected work
            </h2>
            <p className="mt-3 text-ink-muted">
              Systems where correctness matters: money that has to add up and messages that must arrive once.
            </p>
          </div>
          <ButtonLink
            href="/projects"
            variant="secondary"
            icon={<ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />}
          >
            View all {projects.length} projects
          </ButtonLink>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          <li className="reveal md:col-span-2">
            <ProjectCard project={lead} variant="lead" />
          </li>
          {rest.map((project) => (
            <li key={project.slug} className="reveal flex">
              <ProjectCard project={project} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
