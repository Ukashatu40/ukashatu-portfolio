import "server-only";

import type { ProjectFormOptions } from "@/components/admin/ProjectForm";
import { categories, provenanceLabels } from "@/content/categories";
import type { ProjectFormValues } from "@/lib/content/mappers";
import { projectOptions } from "@/lib/content/repository";
import { provenances } from "@/lib/content/schema";
import { getTechnology, techLayers, techSlugs } from "@/lib/tech";

const layerLabel = new Map(
  techLayers.map(({ layer, label }) => [layer, label]),
);

/** Choices for the admin's pickers: the vocabularies kept in code, plus the current project list. */
export async function projectPickerOptions(): Promise<ProjectFormOptions> {
  const projects = await projectOptions();
  return {
    technologies: techSlugs
      .map((slug) => {
        const tech = getTechnology(slug);
        return {
          value: slug,
          label: tech.name,
          group: layerLabel.get(tech.layer),
        };
      })
      .sort((a, b) => a.label.localeCompare(b.label)),
    categories: categories.map((category) => ({
      value: category.id,
      label: category.label,
    })),
    provenances: provenances.map((value) => ({
      value,
      label: provenanceLabels[value],
    })),
    projects: projects.map((project) => ({
      value: project.slug,
      label: project.published ? project.title : `${project.title} (draft)`,
    })),
  };
}

export function blankProject(): ProjectFormValues {
  return {
    slug: "",
    title: "",
    shortDescription: "",
    fullDescription: [],
    kind: "",
    primaryCategory: null,
    categories: [],
    featured: false,
    published: false,
    year: new Date().getFullYear(),
    provenance: null,
    provenanceNote: "",
    role: "",
    inProgress: false,
    coverImage: null,
    screenshots: [],
    repositoryUrl: "",
    relatedRepositories: [],
    liveUrl: "",
    liveNote: "",
    relatedProjects: [],
    technologies: [],
    programmingLanguages: [],
    frameworks: [],
    databases: [],
    messaging: [],
    infrastructure: [],
    developerTools: [],
    integrations: [],
    engineeringConcepts: [],
    keyFeatures: [],
    problem: "",
    solution: "",
    architecture: null,
    challenges: [],
    engineeringDecisions: [],
    testing: null,
    deployment: null,
    limitations: [],
    confidentialityNotes: "",
  };
}
