import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";

import { getCategory } from "@/content/categories";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/project";

import { TechList } from "../ui/TechList";
import { ConceptTags } from "./ConceptTags";
import { ProjectPreview } from "./ProjectPreview";
import { ProvenanceBadge } from "./ProvenanceBadge";

type Props = {
  project: Project;
  /** `lead` lays the card out horizontally from the `lg` breakpoint, for the first featured project. */
  variant?: "standard" | "lead";
  /** Heading level for the title, so the card fits the page outline. */
  headingLevel?: "h2" | "h3";
  className?: string;
};

export function projectHref(project: Project): string {
  return `/projects/${project.slug}`;
}

/**
 * Project card (design doc §9.3). The title link is stretched over the whole card;
 * the source and demo links sit above it so they stay separately clickable.
 */
export function ProjectCard({ project, variant = "standard", headingLevel = "h3", className }: Props) {
  const Heading = headingLevel;
  const lead = variant === "lead";
  const label = project.primaryCategory ? getCategory(project.primaryCategory).label : project.kind;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface",
        "transition-[border-color] duration-150 ease-standard hover:border-line-strong",
        "has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-3 has-[.card-link:focus-visible]:outline-act",
        lead && "lg:flex-row",
        className,
      )}
    >
      <ProjectPreview
        project={project}
        className={cn(
          "aspect-[16/9] border-b border-line",
          lead && "lg:aspect-auto lg:w-[56%] lg:border-r lg:border-b-0",
          lead && !project.coverImage && "lg:p-8",
        )}
      />

      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", lead && "lg:p-8")}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="rounded-control bg-raised px-2 py-0.5 text-caption text-ink-muted">{label}</span>
          <ProvenanceBadge project={project} />
        </div>

        <Heading className={cn("mt-4 font-semibold", lead ? "font-semiwide text-h2" : "text-h3")}>
          <Link
            href={projectHref(project)}
            prefetch={true}
            className="card-link underline-offset-4 after:absolute after:inset-0 focus-visible:outline-none group-hover:underline"
          >
            {project.title}
          </Link>
        </Heading>

        <p className={cn("mt-2 text-ink-muted", lead ? "text-body" : "line-clamp-2 text-small")}>
          {project.shortDescription}
        </p>

        <TechList slugs={project.technologies} limit={lead ? 6 : 4} label="Built with" className="mt-5" />
        <ConceptTags concepts={project.engineeringConcepts} limit={lead ? 4 : 3} className="mt-4" />

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4 text-small">
            <span aria-hidden="true" className="inline-flex items-center gap-1.5 font-semibold text-act">
              Read case study
              <ArrowRight className="size-4 transition-transform duration-150 ease-standard group-hover:translate-x-0.5" strokeWidth={1.75} />
            </span>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

/** Source and demo links; omitted when they don't exist, "Code private" for employer work. */
function ProjectLinks({ project }: { project: Project }) {
  const { repositoryUrl, liveUrl, provenance, title } = project;

  if (!repositoryUrl && !liveUrl) {
    return provenance === "employment" ? (
      <span className="inline-flex items-center gap-1.5 text-caption text-ink-muted">
        <Lock aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
        Code private
      </span>
    ) : null;
  }

  const linkClass =
    "relative z-10 -my-2 inline-flex min-h-10 items-center gap-1 rounded-control text-ink-muted transition-colors duration-150 hover:text-ink";

  return (
    <span className="flex items-center gap-4">
      {repositoryUrl && (
        <a href={repositoryUrl} className={linkClass}>
          Source<span className="sr-only"> code for {title} on GitHub</span>
          <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
        </a>
      )}
      {liveUrl && (
        <a href={liveUrl} className={linkClass}>
          Live demo<span className="sr-only"> of {title}</span>
          <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
        </a>
      )}
    </span>
  );
}
