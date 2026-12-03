import type { TechSlug } from "@/lib/tech";
import type { Project } from "@/types/project";

import type { ProjectData } from "./schema";

/**
 * Conversions between the validated project shape (`ProjectData`, what the admin edits)
 * and the rendered shape (`Project`, what components read). They differ only in naming
 * and in how "not set" is spelled.
 */

/** Optional lists are "not set" when empty, matching how the content files spell them. */
function some<T>(items: readonly T[] | undefined): readonly T[] | undefined {
  return items && items.length > 0 ? items : undefined;
}

function block(
  value: { summary: string; items: readonly string[] } | undefined,
) {
  return value
    ? { summary: value.summary, items: some(value.items) }
    : undefined;
}

export function toProject(data: ProjectData, position: number): Project {
  return {
    slug: data.slug,
    title: data.title,
    shortDescription: data.shortDescription,
    fullDescription: data.fullDescription,
    kind: data.kind,
    primaryCategory: data.primaryCategory,
    categories: data.categories,
    featured: data.featured,
    order: position,
    year: data.year,
    provenance: data.provenance,
    provenanceNote: data.provenanceNote,
    role: data.role,
    status: data.inProgress ? "in-progress" : undefined,
    coverImage: data.coverImage ?? undefined,
    screenshots: data.screenshots,
    repositoryUrl: data.repositoryUrl,
    relatedRepositories: some(data.relatedRepositories),
    liveUrl: data.liveUrl,
    liveNote: data.liveNote,
    relatedProjects: some(data.relatedProjects),
    technologies: data.technologies as TechSlug[],
    programmingLanguages: data.programmingLanguages,
    frameworks: data.frameworks,
    databases: data.databases,
    messaging: some(data.messaging),
    infrastructure: data.infrastructure,
    developerTools: data.developerTools,
    integrations: some(data.integrations),
    engineeringConcepts: data.engineeringConcepts,
    keyFeatures: data.keyFeatures,
    problem: data.problem,
    solution: data.solution,
    architecture: data.architecture ?? undefined,
    challenges: data.challenges.map((detail) => ({
      ...detail,
      evidence: some(detail.evidence),
    })),
    engineeringDecisions: data.engineeringDecisions,
    testing: block(data.testing),
    deployment: block(data.deployment),
    limitations: some(data.limitations),
    confidentialityNotes: data.confidentialityNotes,
  };
}

/** The editable form of a project: every field present, "not set" as empty values. */
export function toProjectInput(project: Project, published = true) {
  return {
    slug: project.slug,
    title: project.title,
    shortDescription: project.shortDescription,
    fullDescription: [...project.fullDescription],
    kind: project.kind,
    primaryCategory: project.primaryCategory,
    categories: [...project.categories],
    featured: project.featured,
    published,
    year: project.year,
    provenance: project.provenance ?? null,
    provenanceNote: project.provenanceNote ?? "",
    role: project.role ?? "",
    inProgress: project.status === "in-progress",
    coverImage: project.coverImage
      ? { ...project.coverImage, caption: project.coverImage.caption ?? "" }
      : null,
    screenshots: project.screenshots.map((image) => ({
      ...image,
      caption: image.caption ?? "",
    })),
    repositoryUrl: project.repositoryUrl ?? "",
    relatedRepositories: (project.relatedRepositories ?? []).map((repo) => ({
      ...repo,
    })),
    liveUrl: project.liveUrl ?? "",
    liveNote: project.liveNote ?? "",
    relatedProjects: (project.relatedProjects ?? []).map((related) => ({
      ...related,
    })),
    technologies: [...project.technologies],
    programmingLanguages: [...project.programmingLanguages],
    frameworks: [...project.frameworks],
    databases: [...project.databases],
    messaging: [...(project.messaging ?? [])],
    infrastructure: [...project.infrastructure],
    developerTools: [...project.developerTools],
    integrations: [...(project.integrations ?? [])],
    engineeringConcepts: [...project.engineeringConcepts],
    keyFeatures: [...project.keyFeatures],
    problem: project.problem ?? "",
    solution: project.solution ?? "",
    architecture: project.architecture
      ? structuredClone(project.architecture)
      : null,
    challenges: project.challenges.map((detail) => ({
      title: detail.title,
      problem: detail.problem,
      approach: detail.approach,
      evidence: (detail.evidence ?? []).map((item) => ({
        path: item.path,
        url: item.url ?? "",
      })),
    })),
    engineeringDecisions: project.engineeringDecisions.map((decision) => ({
      title: decision.title,
      decision: decision.decision,
      reference: decision.reference
        ? { label: decision.reference.label, url: decision.reference.url ?? "" }
        : null,
    })),
    testing: project.testing
      ? {
          summary: project.testing.summary,
          items: [...(project.testing.items ?? [])],
        }
      : null,
    deployment: project.deployment
      ? {
          summary: project.deployment.summary,
          items: [...(project.deployment.items ?? [])],
        }
      : null,
    limitations: [...(project.limitations ?? [])],
    confidentialityNotes: project.confidentialityNotes ?? "",
  };
}
export type ProjectFormValues = ReturnType<typeof toProjectInput>;
