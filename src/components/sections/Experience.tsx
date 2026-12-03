import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { PageSection } from "@/components/layout/PageSection";
import { projectHref } from "@/components/projects/ProjectCard";
import { getSiteContent } from "@/lib/content";
import { createCatalogue } from "@/lib/projects";

/**
 * Career timeline, most recent first. Roles, dates and locations are exactly as on the résumé;
 * each organisation links to the case studies from that work.
 */
export async function Experience() {
  const { experience, projects: published } = await getSiteContent();
  if (experience.length === 0) return null;
  const catalogue = createCatalogue(published);
  return (
    <PageSection id="experience" title="Experience">
      <ol className="space-y-14">
        {experience.map((entry) => {
          const projects = catalogue.resolve(entry.projects ?? []);

          return (
            <li key={entry.organisation} className="reveal">
              <h3 className="font-semiwide text-h3 font-semibold">{entry.organisation}</h3>

              <ol className="mt-5">
                {entry.roles.map((role, index) => {
                  const current = role.end === null;
                  const last = index === entry.roles.length - 1;
                  return (
                    <li key={role.title} className="grid gap-x-8 gap-y-1 md:grid-cols-[10rem_minmax(0,1fr)]">
                      <div className="text-small text-ink-muted md:pt-px">
                        <p className="tabular-nums">
                          {role.start} – {current ? <span className="text-act">present</span> : role.end}
                        </p>
                        <p className="hidden md:block">{role.location}</p>
                      </div>

                      <div className={`relative border-l border-line pl-5 ${last ? "" : "pb-8"}`}>
                        <span
                          aria-hidden="true"
                          className={`absolute top-1.5 -left-[0.3125rem] size-2.5 rounded-full ring-4 ring-canvas ${
                            current ? "bg-act" : "bg-line-strong"
                          }`}
                        />
                        <p className="font-semibold">{role.title}</p>
                        <p className="text-small text-ink-muted md:hidden">{role.location}</p>
                        <ul className="mt-3 max-w-[65ch] list-disc space-y-1.5 pl-5 text-small marker:text-ink-muted">
                          {role.highlights.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {projects.length > 0 && (
                <div className="mt-6 md:ml-[12rem]">
                  <p className="text-caption text-ink-muted">Case studies</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={projectHref(project)}
                          className="group inline-flex min-h-9 items-center gap-1.5 rounded-control border border-line px-3 text-small transition-colors duration-150 hover:border-line-strong hover:bg-raised"
                        >
                          {project.title}
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 text-ink-muted transition-transform duration-150 ease-standard group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </PageSection>
  );
}
