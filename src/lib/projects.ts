import { categories, getCategory, isCategoryId } from "@/content/categories";
import { getSiteContent } from "@/lib/content";
import { getTechnology, isTechSlug, sortByLayer, type TechSlug } from "@/lib/tech";
import type { CategoryId, Project } from "@/types/project";

/** Every technology a project lists, once each, in layer order. */
export function allTechnologies(project: Project): TechSlug[] {
  const all = [
    ...project.technologies,
    ...project.programmingLanguages,
    ...project.frameworks,
    ...project.databases,
    ...(project.messaging ?? []),
    ...project.infrastructure,
    ...project.developerTools,
    ...(project.integrations ?? []),
  ];
  return sortByLayer([...new Set(all)]);
}

export function usesTechnology(project: Project, tech: TechSlug): boolean {
  return allTechnologies(project).includes(tech);
}

/** Validated catalogue filters. Unknown values are kept so the page can say so. */
export type CatalogueFilter = {
  category: CategoryId | null;
  tech: TechSlug | null;
  unknownCategory: string | null;
  unknownTech: string | null;
};

function first(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw && raw.length > 0 ? raw : null;
}

export function parseFilter(params: Record<string, string | string[] | undefined>): CatalogueFilter {
  const category = first(params.category);
  const tech = first(params.tech);
  return {
    category: category && isCategoryId(category) ? category : null,
    tech: tech && isTechSlug(tech) ? tech : null,
    unknownCategory: category && !isCategoryId(category) ? category : null,
    unknownTech: tech && !isTechSlug(tech) ? tech : null,
  };
}

/** Builds a catalogue URL; omitted values are dropped so URLs stay short and shareable. */
export function catalogueHref(filter: { category?: CategoryId | null; tech?: TechSlug | null }): string {
  const params = new URLSearchParams();
  if (filter.category) params.set("category", filter.category);
  if (filter.tech) params.set("tech", filter.tech);
  const query = params.toString();
  return query ? `/projects?${query}` : "/projects";
}

/** "7 fintech and financial systems projects", "1 project built with Kafka", etc. */
export function describeResults(count: number, filter: Pick<CatalogueFilter, "category" | "tech">): string {
  const noun = filter.category
    ? getCategory(filter.category).noun[count === 1 ? 0 : 1]
    : count === 1
      ? "project"
      : "projects";
  const tech = filter.tech ? ` built with ${getTechnology(filter.tech).name}` : "";
  return `${count} ${noun}${tech}`;
}

/**
 * Queries over one list of projects (the published ones, in display order). Built per
 * request from the cached content snapshot; every method is a cheap in-memory lookup.
 */
export function createCatalogue(projects: readonly Project[]) {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));

  return {
    projects,

    getProject(slug: string): Project | undefined {
      return bySlug.get(slug);
    },

    featured(): Project[] {
      return projects.filter((project) => project.featured);
    },

    /**
     * Projects matching a filter. Filtering selects from one list, so a project that
     * belongs to several categories still appears once.
     */
    filter(filter: Pick<CatalogueFilter, "category" | "tech">): Project[] {
      return projects.filter(
        (project) =>
          (!filter.category || project.categories.includes(filter.category)) &&
          (!filter.tech || usesTechnology(project, filter.tech)),
      );
    },

    /** Count per category under the current technology filter, so a chip never promises results it can't show. */
    categoryCounts(tech: TechSlug | null): { all: number; byCategory: Record<CategoryId, number> } {
      const pool = tech ? projects.filter((project) => usesTechnology(project, tech)) : projects;
      const byCategory = Object.fromEntries(
        categories.map(({ id }) => [id, pool.filter((project) => project.categories.includes(id)).length]),
      ) as Record<CategoryId, number>;
      return { all: pool.length, byCategory };
    },

    /** Previous and next project in display order, wrapping around. */
    adjacent(slug: string): { previous: Project; next: Project } | null {
      const index = projects.findIndex((project) => project.slug === slug);
      if (index === -1 || projects.length < 2) return null;
      const previous = projects[(index - 1 + projects.length) % projects.length];
      const next = projects[(index + 1) % projects.length];
      if (!previous || !next) return null;
      return { previous, next };
    },

    /**
     * Resolves slugs referenced from elsewhere (experience, focus areas, related projects).
     * Unpublished or deleted projects are skipped, so hiding a project never breaks a page.
     */
    resolve(slugs: readonly string[]): Project[] {
      return slugs.map((slug) => bySlug.get(slug)).filter((project) => project !== undefined);
    },
  };
}

export type Catalogue = ReturnType<typeof createCatalogue>;

export async function getCatalogue(): Promise<Catalogue> {
  const content = await getSiteContent();
  return createCatalogue(content.projects);
}
