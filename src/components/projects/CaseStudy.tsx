import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { diagramLegend } from "@/components/diagram/DiagramPrimitives";
import { StaticDiagram } from "@/components/diagram/StaticDiagram";
import { TechList } from "@/components/ui/TechList";
import { getCategory, statusLabels } from "@/content/categories";
import { layoutNarrowFigure, layoutWideFigure } from "@/lib/architecture";
import { type Catalogue, catalogueHref } from "@/lib/projects";
import type { TechSlug } from "@/lib/tech";
import type { ArchitectureSpec, Project } from "@/types/project";

import { ConceptTags } from "./ConceptTags";
import { projectHref } from "./ProjectCard";
import { ProvenanceBadge } from "./ProvenanceBadge";

/**
 * Case-study page (design doc §8.2): a fixed rhythm so every project reads the same way.
 * Sections without verified content are left out rather than padded.
 */

type Section = { id: string; title: string; content: ReactNode };

export function CaseStudy({ project, catalogue }: { project: Project; catalogue: Catalogue }) {
  const sections = buildSections(project);
  const adjacent = catalogue.adjacent(project.slug);

  return (
    <article className="page-container py-12 md:py-16">
      <Link
        href="/projects"
        className="-ml-1 inline-flex min-h-10 items-center gap-1.5 rounded-control px-1 text-small text-ink-muted transition-colors duration-150 hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
        All projects
      </Link>

      <CaseStudyHeader project={project} catalogue={catalogue} />

      <div className="mt-14 grid gap-12 border-t border-line pt-12 lg:grid-cols-12 lg:gap-8">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24">
            <p className="text-caption text-ink-muted">On this page</p>
            <ol className="mt-3 space-y-1 border-l border-line">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent py-1 pl-4 text-small text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 space-y-16 lg:col-span-9">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
              <h2 id={`${section.id}-title`} className="font-semiwide text-h2 font-semibold">
                {section.title}
              </h2>
              <div className="mt-6">{section.content}</div>
            </section>
          ))}
        </div>
      </div>

      {adjacent && (
        <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          <AdjacentLink project={adjacent.previous} direction="previous" />
          <AdjacentLink project={adjacent.next} direction="next" />
        </nav>
      )}
    </article>
  );
}

/** Navigation fallback in the shared App Shell: the case study's outline, so nothing jumps when it arrives. */
export function CaseStudySkeleton() {
  const bar = "rounded-control bg-raised";
  return (
    <div className="page-container py-12 md:py-16" aria-busy="true">
      <span role="status" className="sr-only">
        Loading project
      </span>
      <Link
        href="/projects"
        className="-ml-1 inline-flex min-h-10 items-center gap-1.5 rounded-control px-1 text-small text-ink-muted transition-colors duration-150 hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
        All projects
      </Link>
      <div aria-hidden="true" className="mt-6 animate-pulse motion-reduce:animate-none">
        <div className={`h-6 w-48 ${bar}`} />
        <div className={`mt-5 h-12 w-full max-w-[32rem] ${bar}`} />
        <div className={`mt-3 h-12 w-2/3 max-w-[24rem] ${bar}`} />
        <div className={`mt-6 h-5 w-full max-w-[36rem] ${bar}`} />
        <div className="mt-8 grid max-w-[48rem] grid-cols-2 gap-6 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`h-10 ${bar}`} />
          ))}
        </div>
        <div className="mt-14 border-t border-line pt-12">
          <div className={`h-8 w-40 ${bar}`} />
          <div className={`mt-6 h-40 w-full max-w-[65ch] ${bar}`} />
        </div>
      </div>
    </div>
  );
}

function CaseStudyHeader({ project, catalogue }: { project: Project; catalogue: Catalogue }) {
  const category = project.primaryCategory ? getCategory(project.primaryCategory).label : null;
  const facts: { term: string; value: string }[] = [
    { term: "Type", value: project.kind },
    { term: "Year", value: String(project.year) },
    ...(project.role ? [{ term: "My role", value: project.role }] : []),
    ...(project.status ? [{ term: "Status", value: statusLabels[project.status] }] : []),
  ];

  return (
    <header className="mt-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {category && <span className="rounded-control bg-raised px-2 py-0.5 text-caption text-ink-muted">{category}</span>}
        <ProvenanceBadge project={project} />
      </div>
      <h1 className="mt-5 max-w-[22ch] font-wide text-display font-semibold">{project.title}</h1>
      <p className="mt-4 max-w-[60ch] text-body-lg text-ink-muted">{project.shortDescription}</p>

      <dl className="mt-8 grid max-w-[48rem] grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.term} className={fact.term === "My role" ? "col-span-2" : undefined}>
            <dt className="text-caption text-ink-muted">{fact.term}</dt>
            <dd className="mt-1 text-small">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {project.provenanceNote && <p className="mt-6 max-w-[65ch] text-small text-ink-muted">{project.provenanceNote}</p>}

      <ProjectLinkRow project={project} />
      <RelatedProjects project={project} catalogue={catalogue} />
    </header>
  );
}

/** "Same system" links between a backend and its frontends. */
function RelatedProjects({ project, catalogue }: { project: Project; catalogue: Catalogue }) {
  const related = (project.relatedProjects ?? []).flatMap((item) => {
    const target = catalogue.getProject(item.slug);
    return target ? [{ ...item, target }] : [];
  });
  if (related.length === 0) return null;

  return (
    <ul aria-label="Part of the same system" className="mt-6 flex flex-col gap-2">
      {related.map(({ slug, label, target }) => (
        <li key={slug}>
          <Link
            href={projectHref(target)}
            prefetch={true}
            className="group inline-flex min-h-10 items-center gap-2 rounded-control text-small"
          >
            <span className="text-ink-muted">{label}:</span>
            <span className="font-semibold text-data underline-offset-4 group-hover:underline">{target.title}</span>
            <ArrowRight aria-hidden="true" className="size-4 text-data" strokeWidth={1.75} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinkRow({ project }: { project: Project }) {
  const links = [
    ...(project.repositoryUrl ? [{ label: "Source code", url: project.repositoryUrl }] : []),
    ...(project.relatedRepositories ?? []).map((repo) => ({ label: repo.label, url: repo.url })),
  ];

  if (links.length === 0 && !project.liveUrl) {
    return project.provenance === "employment" || project.provenance === "internship" ? (
      <p className="mt-8 inline-flex items-center gap-2 rounded-control border border-line px-3 py-2 text-small text-ink-muted">
        <Lock aria-hidden="true" className="size-4" strokeWidth={1.75} />
        {project.provenance === "employment"
          ? "The code belongs to my employer, so it isn't linked."
          : "The code isn't linked here."}
      </p>
    ) : null;
  }

  const linkClass =
    "inline-flex min-h-11 items-center gap-2 rounded-control border border-line-strong px-4 text-small font-semibold transition-colors duration-150 hover:border-ink hover:bg-raised";

  return (
    <div className="mt-8">
      <ul className="flex flex-wrap gap-3">
        {project.liveUrl && (
          <li>
            <a href={project.liveUrl} className={`${linkClass} border-act bg-act text-on-act hover:bg-[color-mix(in_oklab,var(--act)_86%,var(--ink))]`}>
              Live demo
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </a>
          </li>
        )}
        {links.map((link) => (
          <li key={link.url}>
            <a href={link.url} className={linkClass}>
              {link.label}
              <span className="sr-only"> on GitHub</span>
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </a>
          </li>
        ))}
      </ul>
      {project.liveNote && <p className="mt-3 text-caption text-ink-muted">{project.liveNote}</p>}
    </div>
  );
}

function buildSections(project: Project): Section[] {
  const sections: Section[] = [];

  sections.push({
    id: "overview",
    title: "Overview",
    content: (
      <div className="max-w-[65ch] space-y-4">
        {project.fullDescription.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {project.keyFeatures.length > 0 && (
          <>
            <h3 className="pt-4 text-h3 font-semibold">What it does</h3>
            <ul className="list-disc space-y-2 pl-5 marker:text-ink-muted">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    ),
  });

  if (project.problem || project.solution) {
    sections.push({
      id: "problem",
      title: "Problem and approach",
      content: (
        <dl className="grid max-w-[65ch] gap-6">
          {project.problem && (
            <div>
              <dt className="text-caption font-semibold text-ink-muted uppercase">The problem</dt>
              <dd className="mt-2">{project.problem}</dd>
            </div>
          )}
          {project.solution && (
            <div>
              <dt className="text-caption font-semibold text-ink-muted uppercase">The approach</dt>
              <dd className="mt-2">{project.solution}</dd>
            </div>
          )}
        </dl>
      ),
    });
  }

  if (project.architecture) {
    sections.push({
      id: "architecture",
      title: "Architecture",
      content: <ArchitectureFigure slug={project.slug} spec={project.architecture} />,
    });
  }

  sections.push({ id: "stack", title: "Stack", content: <StackTable project={project} /> });

  if (project.engineeringConcepts.length > 0) {
    sections.push({
      id: "concepts",
      title: "Engineering concepts",
      content: <ConceptTags concepts={project.engineeringConcepts} className="gap-2" />,
    });
  }

  if (project.challenges.length > 0) {
    sections.push({
      id: "implementation",
      title: "Key implementation details",
      content: (
        <ol className="space-y-6">
          {project.challenges.map((challenge, index) => (
            <li key={challenge.title} className="rounded-card border border-line bg-surface p-5 sm:p-6">
              <h3 className="flex gap-3 text-h3 font-semibold">
                <span aria-hidden="true" className="font-mono text-small leading-[inherit] text-ink-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {challenge.title}
              </h3>
              <dl className="mt-4 grid gap-4 md:grid-cols-2 md:gap-8">
                <div>
                  <dt className="text-caption font-semibold text-ink-muted uppercase">What had to be true</dt>
                  <dd className="mt-1.5 text-small">{challenge.problem}</dd>
                </div>
                <div>
                  <dt className="text-caption font-semibold text-ink-muted uppercase">How it works</dt>
                  <dd className="mt-1.5 text-small">{challenge.approach}</dd>
                </div>
              </dl>
              {challenge.evidence && challenge.evidence.length > 0 && (
                <div className="mt-4 border-t border-line pt-4">
                  <p className="text-caption text-ink-muted">Where to look</p>
                  <ul className="mt-1.5 flex flex-col gap-1">
                    {challenge.evidence.map((item) => (
                      <li key={item.path} className="min-w-0">
                        {item.url ? (
                          <a
                            href={item.url}
                            className="inline-flex max-w-full items-center gap-1 font-mono text-caption break-all text-data underline-offset-4 hover:underline"
                          >
                            {item.path}
                            <span className="sr-only"> on GitHub</span>
                            <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.75} />
                          </a>
                        ) : (
                          <code className="font-mono text-caption break-all text-ink-muted">{item.path}</code>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      ),
    });
  }

  if (project.engineeringDecisions.length > 0) {
    sections.push({
      id: "decisions",
      title: "Design decisions",
      content: (
        <ul className="divide-y divide-line border-y border-line">
          {project.engineeringDecisions.map((decision) => (
            <li key={decision.title} className="grid gap-2 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
              <div>
                <h3 className="font-semibold">{decision.title}</h3>
                {decision.reference &&
                  (decision.reference.url ? (
                    <a
                      href={decision.reference.url}
                      className="mt-1 inline-flex items-center gap-1 font-mono text-caption text-data underline-offset-4 hover:underline"
                    >
                      {decision.reference.label}
                      <span className="sr-only"> on GitHub</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <p className="mt-1 font-mono text-caption text-ink-muted">{decision.reference.label}</p>
                  ))}
              </div>
              <p className="text-small text-ink-muted">{decision.decision}</p>
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (project.testing || project.deployment) {
    sections.push({
      id: "delivery",
      title: project.testing && project.deployment ? "Testing and deployment" : project.testing ? "Testing" : "Deployment",
      content: (
        <div className="grid gap-6 md:grid-cols-2">
          {project.testing && <DeliveryBlock title="Testing" block={project.testing} />}
          {project.deployment && <DeliveryBlock title="Deployment" block={project.deployment} />}
        </div>
      ),
    });
  }

  const images = [...(project.coverImage ? [project.coverImage] : []), ...project.screenshots];
  if (images.length > 0) {
    sections.push({
      id: "screenshots",
      title: images.length === 1 ? "Screenshot" : "Screenshots",
      content: (
        <ul className="grid gap-6 md:grid-cols-2">
          {images.map((shot, index) => (
            <li key={shot.src} className={index === 0 ? "md:col-span-2" : undefined}>
              <figure>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes={index === 0 ? "(min-width: 1024px) 70vw, 100vw" : "(min-width: 768px) 35vw, 100vw"}
                  className="rounded-card border border-line"
                />
                {shot.caption && <figcaption className="mt-2 text-caption text-ink-muted">{shot.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      ),
    });
  }

  if ((project.limitations && project.limitations.length > 0) || project.confidentialityNotes) {
    sections.push({
      id: "limitations",
      title: "Limitations and notes",
      content: (
        <div className="max-w-[65ch] space-y-4">
          {project.limitations && project.limitations.length > 0 && (
            <ul className="list-disc space-y-2 pl-5 marker:text-ink-muted">
              {project.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {project.confidentialityNotes && (
            <p className="flex gap-2 rounded-control border border-line px-4 py-3 text-small text-ink-muted">
              <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
              {project.confidentialityNotes}
            </p>
          )}
        </div>
      ),
    });
  }

  // For frontends the screenshots are the evidence, so they come straight after the overview.
  if (project.primaryCategory === "frontend") {
    const index = sections.findIndex((section) => section.id === "screenshots");
    const [shots] = index > 1 ? sections.splice(index, 1) : [];
    if (shots) sections.splice(1, 0, shots);
  }

  return sections;
}

function ArchitectureFigure({ slug, spec }: { slug: string; spec: ArchitectureSpec }) {
  const narrow = layoutNarrowFigure(spec);
  const wide = layoutWideFigure(spec);
  const textNodes = [...spec.flow, ...(spec.branches ?? []).map((branch) => branch.node)];

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:items-start">
      <figure className="group">
        <div className="drawing-canvas rounded-card border border-line p-4 sm:p-6">
          <StaticDiagram diagram={narrow} id={`${slug}-narrow`} label={spec.summary} className="xs:hidden" />
          <StaticDiagram
            diagram={wide}
            id={`${slug}-wide`}
            label={spec.summary}
            className="mx-auto hidden max-w-[36rem] xs:block"
          />
        </div>
        <figcaption className="mt-3 text-caption text-ink-muted">
          {spec.caption} {diagramLegend(narrow.nodes, narrow.edges)}
        </figcaption>
      </figure>

      <div className="space-y-4">
        {spec.description.map((paragraph) => (
          <p key={paragraph} className="text-ink-muted">
            {paragraph}
          </p>
        ))}
        <details className="group/details rounded-control border border-line">
          <summary className="flex min-h-11 cursor-pointer items-center px-4 text-small font-semibold">
            Read the diagram as text
          </summary>
          <dl className="space-y-3 border-t border-line px-4 py-4 text-small">
            {textNodes.map((node) => (
              <div key={node.id}>
                <dt className="font-semibold">{node.title}</dt>
                {node.detail && <dd className="text-ink-muted">{node.detail}</dd>}
              </div>
            ))}
          </dl>
        </details>
      </div>
    </div>
  );
}

const stackGroups: { key: keyof Project; label: string }[] = [
  { key: "programmingLanguages", label: "Languages" },
  { key: "frameworks", label: "Frameworks and libraries" },
  { key: "databases", label: "Data" },
  { key: "messaging", label: "Messaging" },
  { key: "infrastructure", label: "Infrastructure and operations" },
  { key: "developerTools", label: "Developer tools and testing" },
  { key: "integrations", label: "Third-party services" },
];

function StackTable({ project }: { project: Project }) {
  const rows = stackGroups
    .map((group) => ({ ...group, slugs: (project[group.key] as readonly TechSlug[] | undefined) ?? [] }))
    .filter((group) => group.slugs.length > 0);

  return (
    <div>
      <dl className="divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <div key={row.key} className="grid gap-3 py-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
            <dt className="text-small text-ink-muted">{row.label}</dt>
            <dd>
              <TechList slugs={row.slugs} linkTo={(slug) => catalogueHref({ tech: slug })} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-caption text-ink-muted">Select a technology to see every project that uses it.</p>
    </div>
  );
}

function DeliveryBlock({ title, block }: { title: string; block: { summary: string; items?: readonly string[] } }) {
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-small">{block.summary}</p>
      {block.items && block.items.length > 0 && (
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-small text-ink-muted marker:text-ink-muted">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AdjacentLink({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const next = direction === "next";
  return (
    <Link
      href={projectHref(project)}
      prefetch={true}
      className={`group flex flex-col gap-1 rounded-card border border-line p-5 transition-colors duration-150 hover:border-line-strong hover:bg-surface ${next ? "sm:items-end sm:text-right" : ""}`}
    >
      <span className="inline-flex items-center gap-1.5 text-caption text-ink-muted">
        {!next && <ArrowLeft aria-hidden="true" className="size-3.5" strokeWidth={1.75} />}
        {next ? "Next project" : "Previous project"}
        {next && <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.75} />}
      </span>
      <span className="font-semibold group-hover:underline">{project.title}</span>
    </Link>
  );
}
