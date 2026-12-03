import { X } from "lucide-react";

import { categories } from "@/content/categories";
import { catalogueHref } from "@/lib/projects";
import { cn } from "@/lib/cn";
import { getTechnology, type TechSlug } from "@/lib/tech";
import type { CategoryId } from "@/types/project";

import { MarkTile } from "../ui/MarkTile";
import { FilterLink } from "./FilterLink";

type Props = {
  active: CategoryId | null;
  tech: TechSlug | null;
  counts: { all: number; byCategory: Record<CategoryId, number> };
};

const chipBase =
  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-control border px-3.5 text-small whitespace-nowrap transition-colors duration-150 ease-standard";

/**
 * Category filter (design doc §9.3): a row of links with counts. The active chip is amber
 * and marked aria-current. On small screens the row scrolls sideways. An active technology
 * filter shows as a removable token at the end.
 */
export function CategoryFilter({ active, tech, counts }: Props) {
  const items = [
    { id: null, label: "All projects", count: counts.all },
    ...categories.map((category) => ({ id: category.id, label: category.label, count: counts.byCategory[category.id] })),
  ];
  const technology = tech ? getTechnology(tech) : null;

  return (
    <nav aria-label="Filter projects by category" className="-mx-[clamp(1rem,5vw,4rem)] sm:mx-0">
      <ul className="relative flex gap-2 overflow-x-auto px-[clamp(1rem,5vw,4rem)] pb-1 [scrollbar-width:thin] sm:flex-wrap sm:overflow-visible sm:px-0">
        {items.map((item) => {
          const isActive = item.id === active;
          const isEmpty = item.count === 0 && !isActive;
          return (
            <li key={item.id ?? "all"}>
              <FilterLink
                href={catalogueHref({ category: item.id, tech })}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  chipBase,
                  isActive
                    ? "border-act text-act"
                    : "border-line-strong text-ink hover:border-ink hover:bg-raised",
                  isEmpty && "text-ink-muted",
                )}
              >
                {item.label}
                <span className={cn("tabular-nums", isActive ? "text-act" : "text-ink-muted")}>
                  <span className="sr-only">(</span>
                  {item.count}
                  <span className="sr-only"> {item.count === 1 ? "project" : "projects"})</span>
                </span>
              </FilterLink>
            </li>
          );
        })}
        {technology && (
          <li>
            <FilterLink
              href={catalogueHref({ category: active })}
              className={cn(chipBase, "border-data text-ink hover:bg-raised")}
            >
              <MarkTile icon={technology.icon} monogram={technology.monogram} className="-ml-1.5 size-6" />
              Built with {technology.name}
              <X aria-hidden="true" className="size-4 text-ink-muted" strokeWidth={1.75} />
              <span className="sr-only">: remove technology filter</span>
            </FilterLink>
          </li>
        )}
      </ul>
    </nav>
  );
}
