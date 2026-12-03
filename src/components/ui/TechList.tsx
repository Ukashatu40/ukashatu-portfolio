import Link from "next/link";

import { cn } from "@/lib/cn";
import { getTechnology, type TechSlug } from "@/lib/tech";

import { MarkTile } from "./MarkTile";

type Props = {
  slugs: readonly TechSlug[];
  /** Show at most this many, then "+n". The hidden names stay available to screen readers and on hover. */
  limit?: number;
  /** Make each item a link to the catalogue filtered by that technology. */
  linkTo?: (slug: TechSlug) => string;
  /** Accessible name for the list, e.g. "Built with". */
  label?: string;
  className?: string;
};

/**
 * Technologies as mark tile + visible name, so a logo never has to be recognised on its own.
 */
export function TechList({ slugs, limit, linkTo, label, className }: Props) {
  const visible = limit ? slugs.slice(0, limit) : slugs;
  const hidden = limit ? slugs.slice(limit) : [];
  const hiddenNames = hidden.map((slug) => getTechnology(slug).name);

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-x-4 gap-y-2.5", className)}>
      {visible.map((slug) => {
        const tech = getTechnology(slug);
        const content = (
          <>
            <MarkTile icon={tech.icon} monogram={tech.monogram} />
            <span className="text-small">{tech.name}</span>
          </>
        );
        return (
          <li key={slug}>
            {linkTo ? (
              <Link
                href={linkTo(slug)}
                className="-m-1 flex items-center gap-2 rounded-control p-1 transition-colors duration-150 hover:bg-raised"
              >
                {content}
                <span className="sr-only">: see projects built with {tech.name}</span>
              </Link>
            ) : (
              <span className="flex items-center gap-2">{content}</span>
            )}
          </li>
        );
      })}
      {hidden.length > 0 && (
        <li className="flex items-center" title={hiddenNames.join(", ")}>
          <span aria-hidden="true" className="text-small text-ink-muted">
            +{hidden.length}
          </span>
          <span className="sr-only">and {hiddenNames.join(", ")}</span>
        </li>
      )}
    </ul>
  );
}
