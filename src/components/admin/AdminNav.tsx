"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import { cn } from "@/lib/cn";

export type AdminNavItem = { href: string; label: string };

const listClass = "flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0";
const linkClass =
  "flex min-h-10 items-center rounded-control px-3 text-small whitespace-nowrap transition-colors duration-150";

/**
 * Admin sections: a horizontal strip on small screens, a column beside the content on large
 * ones. The current path is request data, so the highlighted version streams in; the static
 * shell carries the same links without a highlight.
 */
export function AdminNav({ items }: { items: readonly AdminNavItem[] }) {
  return (
    <nav aria-label="Admin">
      <Suspense
        fallback={
          <ul className={listClass}>
            {items.map((item) => (
              <li key={item.href} className="shrink-0">
                <Link href={item.href} className={cn(linkClass, "text-ink-muted hover:bg-surface hover:text-ink")}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        }
      >
        <ActiveNav items={items} />
      </Suspense>
    </nav>
  );
}

function ActiveNav({ items }: { items: readonly AdminNavItem[] }) {
  const pathname = usePathname();
  return (
    <ul className={listClass}>
      {items.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                linkClass,
                active ? "bg-raised font-semibold text-ink" : "text-ink-muted hover:bg-surface hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
