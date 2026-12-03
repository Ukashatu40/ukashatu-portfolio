import { cn } from "@/lib/cn";

type Props = {
  concepts: readonly string[];
  limit?: number;
  label?: string;
  className?: string;
};

/**
 * Engineering concepts: square-cornered, blue-outlined tags, deliberately unlike the
 * technology tiles so the two never read as the same kind of thing (design doc §9.3).
 */
export function ConceptTags({ concepts, limit, label = "Engineering concepts", className }: Props) {
  const shown = limit ? concepts.slice(0, limit) : concepts;
  const rest = concepts.length - shown.length;

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {shown.map((concept) => (
        <li
          key={concept}
          className="rounded-tag border border-[color-mix(in_oklab,var(--data)_45%,transparent)] px-1.5 py-0.5 text-caption text-data"
        >
          {concept}
        </li>
      ))}
      {rest > 0 && (
        <li className="px-1 py-0.5 text-caption text-ink-muted">
          <span aria-hidden="true">+{rest}</span>
          <span className="sr-only">and {rest} more on the case study</span>
        </li>
      )}
    </ul>
  );
}
