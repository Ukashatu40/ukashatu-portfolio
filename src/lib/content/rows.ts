import { Prisma } from "@/generated/prisma/client";

import type { ProjectData } from "./schema";

/**
 * Validated data → database columns. Shared by the repository and the seed script,
 * which runs outside Next.js and so can't import server-only modules.
 */

/** JSON columns get plain data: no undefined, no class instances. */
export function json(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}
export function jsonOrNull(value: unknown) {
  return value === null || value === undefined ? Prisma.DbNull : json(value);
}

export function projectRowData(data: ProjectData) {
  return {
    slug: data.slug,
    published: data.published,
    featured: data.featured,
    title: data.title,
    shortDescription: data.shortDescription,
    fullDescription: data.fullDescription,
    kind: data.kind,
    year: data.year,
    primaryCategory: data.primaryCategory,
    categories: data.categories,
    provenance: data.provenance ?? null,
    provenanceNote: data.provenanceNote ?? null,
    authorRole: data.role ?? null,
    inProgress: data.inProgress,
    repositoryUrl: data.repositoryUrl ?? null,
    liveUrl: data.liveUrl ?? null,
    liveNote: data.liveNote ?? null,
    technologies: data.technologies,
    programmingLanguages: data.programmingLanguages,
    frameworks: data.frameworks,
    databases: data.databases,
    messaging: data.messaging,
    infrastructure: data.infrastructure,
    developerTools: data.developerTools,
    integrations: data.integrations,
    engineeringConcepts: data.engineeringConcepts,
    keyFeatures: data.keyFeatures,
    problem: data.problem ?? null,
    solution: data.solution ?? null,
    limitations: data.limitations,
    confidentialityNotes: data.confidentialityNotes ?? null,
    coverImage: jsonOrNull(data.coverImage),
    screenshots: json(data.screenshots),
    relatedRepositories: json(data.relatedRepositories),
    relatedProjects: json(data.relatedProjects),
    architecture: jsonOrNull(data.architecture),
    challenges: json(data.challenges),
    engineeringDecisions: json(data.engineeringDecisions),
    testing: jsonOrNull(data.testing),
    deployment: jsonOrNull(data.deployment),
  };
}
