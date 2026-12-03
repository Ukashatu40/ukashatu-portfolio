import type { ReactNode } from "react";
import type { SimpleIcon } from "simple-icons";

import { cn } from "@/lib/cn";

type Props = {
  /** A Simple Icons mark, rendered monochrome. */
  icon?: SimpleIcon;
  /** Fallback when there is no mark (two letters). */
  monogram?: string;
  /** Any other glyph, e.g. a Lucide interface icon. */
  glyph?: ReactNode;
  size?: "sm" | "md";
  className?: string;
};

/**
 * One fixed tile for every mark (design doc §9.4): monochrome, same size, same frame,
 * so a row of technologies reads as a set rather than a sticker sheet.
 * Always decorative: the visible name beside it carries the meaning.
 */
export function MarkTile({ icon, monogram, glyph, size = "sm", className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-control border border-line bg-raised text-ink",
        size === "sm" ? "size-6" : "size-9",
        className,
      )}
    >
      {icon ? (
        <svg viewBox="0 0 24 24" className={size === "sm" ? "size-3.5" : "size-[1.125rem]"} fill="currentColor">
          <path d={icon.path} />
        </svg>
      ) : glyph ? (
        glyph
      ) : (
        <span className={cn("font-semibold leading-none", size === "sm" ? "text-[0.5625rem]" : "text-caption")}>
          {monogram}
        </span>
      )}
    </span>
  );
}
