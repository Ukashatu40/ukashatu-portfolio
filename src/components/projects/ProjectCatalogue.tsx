import { ViewTransition } from "react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { getCategory } from "@/content/categories";
import { type Catalogue, type CatalogueFilter, catalogueHref, describeResults } from "@/lib/projects";

import { CategoryFilter } from "./CategoryFilter";
import { ProjectCard } from "./ProjectCard";
import { ResultSummary } from "./ResultSummary";

/**
 * The filterable catalogue. All filtering happens on the server from the URL, so every
 * view is a shareable link and works without JavaScript; the result list cross-fades
 * when the filter changes.
 */
export function ProjectCatalogue({ filter, catalogue }: { filter: CatalogueFilter; catalogue: Catalogue }) {
  const invalid = filter.unknownCategory !== null || filter.unknownTech !== null;
  const results = invalid ? [] : catalogue.filter(filter);
  const counts = catalogue.categoryCounts(filter.tech);
  const unfiltered = !filter.category && !filter.tech && !invalid;
  const featured = unfiltered ? results.filter((project) => project.featured) : [];
  const rest = unfiltered ? results.filter((project) => !project.featured) : results;
  const [lead, ...otherFeatured] = featured;
  const filterKey = `${filter.category ?? filter.unknownCategory ?? "all"}|${filter.tech ?? filter.unknownTech ?? ""}`;

  return (
    <>
      <CategoryFilter active={filter.category} tech={filter.tech} counts={counts} />

      {filter.category && (
        <p className="mt-6 max-w-[65ch] text-ink-muted">{getCategory(filter.category).description}</p>
      )}

      <div className="mt-8">
        <ResultSummary text={invalid ? "0 projects" : describeResults(results.length, filter)} />
      </div>

      <ViewTransition key={filterKey} name="catalogue-results" share="catalogue-results" enter="catalogue-results" default="none">
        <div className="mt-6">
          {results.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            <>
              {lead && (
                <section aria-labelledby="featured-title" className="mb-16">
                  <h2 id="featured-title" className="sr-only">
                    Featured projects
                  </h2>
                  <ul className="grid gap-6 md:grid-cols-2">
                    <li className="md:col-span-2">
                      <ProjectCard project={lead} variant="lead" />
                    </li>
                    {otherFeatured.map((project) => (
                      <li key={project.slug} className="flex">
                        <ProjectCard project={project} className="w-full" />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {rest.length > 0 && (
                <section aria-labelledby={unfiltered ? "more-title" : undefined} aria-label={unfiltered ? undefined : "Results"}>
                  {unfiltered && (
                    <h2 id="more-title" className="mb-6 font-semiwide text-h3 font-semibold">
                      More projects
                    </h2>
                  )}
                  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((project) => (
                      <li key={project.slug} className="reveal flex">
                        <ProjectCard project={project} className="w-full" />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
        </div>
      </ViewTransition>
    </>
  );
}

function EmptyState({ filter }: { filter: CatalogueFilter }) {
  const message = filter.unknownCategory
    ? `There's no category called "${filter.unknownCategory}".`
    : filter.unknownTech
      ? `There's no technology called "${filter.unknownTech}" in this catalogue.`
      : "No project matches both of these filters.";

  return (
    <div className="rounded-card border border-dashed border-line-strong px-6 py-12 text-center">
      <p className="font-semibold">{message}</p>
      <p className="mt-2 text-small text-ink-muted">
        {filter.category && filter.tech
          ? "Remove one of the filters, or see every project."
          : "The link may be out of date. Every project is listed on the full catalogue."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {filter.category && filter.tech && (
          <ButtonLink href={catalogueHref({ tech: filter.tech })} variant="secondary">
            Keep only the technology
          </ButtonLink>
        )}
        <ButtonLink href="/projects">View all projects</ButtonLink>
      </div>
    </div>
  );
}
