import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { PageSection } from "@/components/layout/PageSection";
import { projectHref } from "@/components/projects/ProjectCard";
import { getSiteContent } from "@/lib/content";
import { createCatalogue } from "@/lib/projects";

/** Engineering interests, each backed by the case studies that show the work. */
export async function Focus() {
  const { focusAreas, projects: published } = await getSiteContent();
  const catalogue = createCatalogue(published);
  if (focusAreas.length === 0) return null;
  return (
    <PageSection id="focus" title="Focus">
      <p className="reveal max-w-[60ch] text-body-lg">
        The problems I keep coming back to, and where to see each one in my work.
      </p>

      <ol className="mt-10 grid gap-4 md:grid-cols-2">
        {focusAreas.map((area, index) => {
          const projects = catalogue.resolve(area.projects);
          return (
            <li
              key={area.title}
              className={`reveal flex flex-col rounded-card border border-line bg-surface p-5 transition-[border-color] duration-150 ease-standard hover:border-line-strong sm:p-6 ${
                index === focusAreas.length - 1 && focusAreas.length % 2 === 1 ? "md:col-span-2" : ""
              }`}
            >
              <span aria-hidden="true" className="font-mono text-caption text-act tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-h3 font-semibold">{area.title}</h3>
              <p className="mt-2 text-small text-ink-muted">{area.body}</p>
              <div className="mt-auto pt-5">
                <p className="text-caption text-ink-muted">Seen in</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={projectHref(project)}
                        className="group inline-flex min-h-8 items-center gap-1 text-small text-data underline-offset-4 hover:underline"
                      >
                        {project.title}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform duration-150 ease-standard group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </PageSection>
  );
}
