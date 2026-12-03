import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Optional trailing icon; always decorative. */
  icon?: ReactNode;
  size?: Size;
  /**
   * Layout only (margins, width). `cn` doesn't merge conflicting utilities, so don't pass
   * display, height or padding here: use `size`, or wrap the button to show or hide it.
   */
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-control text-small font-semibold transition-[background-color,border-color,color] duration-150 ease-standard";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5",
  sm: "min-h-10 px-4",
};

const variants: Record<Variant, string> = {
  primary: "bg-act text-on-act hover:bg-[color-mix(in_oklab,var(--act)_86%,var(--ink))]",
  secondary: "border border-line-strong text-ink hover:border-ink hover:bg-raised",
};

function isExternal(href: string) {
  return /^(https?:|mailto:)/.test(href);
}

/**
 * A link styled as a button. Internal routes use next/link; external links are
 * plain anchors that open in the same tab (the visitor decides where links open).
 */
export function ButtonLink({ href, children, variant = "primary", size = "md", icon, className }: Props) {
  const classes = cn(base, sizes[size], variants[variant], className);
  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if (isExternal(href) || href.startsWith("#")) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
