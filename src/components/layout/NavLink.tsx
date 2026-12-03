"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/cn";

/** A thin band across the upper middle of the viewport: the section crossing it is "current". */
const SPY_MARGIN = "-35% 0px -60% 0px";

/**
 * Header link that marks where you are: a route (and everything under it), or, on the home
 * page, the section currently being read. The section highlight is visual only; it doesn't
 * set aria-current, so screen readers aren't told about every scroll.
 */
type NavLinkProps = { href: string; children: ReactNode; className?: string };

const baseClass =
  "underline decoration-transparent decoration-2 underline-offset-[0.5rem] transition-[color,text-decoration-color] duration-200 ease-standard";

/**
 * The path is request data, so it is read inside Suspense: prerendered shells (including a
 * case study rendered for a slug added after the build) get the plain link, and the
 * highlight fills in on load.
 */
export function NavLink(props: NavLinkProps) {
  return (
    <Suspense
      fallback={
        <Link href={props.href} className={cn(props.className, baseClass)}>
          {props.children}
        </Link>
      }
    >
      <ActiveNavLink {...props} />
    </Suspense>
  );
}

function ActiveNavLink({ href, children, className }: NavLinkProps) {
  const pathname = usePathname();
  const sectionId = href.startsWith("/#") ? href.slice(2) : null;
  const [sectionInView, setSectionInView] = useState(false);

  useEffect(() => {
    if (!sectionId || pathname !== "/") return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setSectionInView(Boolean(entry?.isIntersecting)), {
      rootMargin: SPY_MARGIN,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionId, pathname]);

  const routeActive = !sectionId && (pathname === href || pathname.startsWith(`${href}/`));
  const active = routeActive || (sectionId !== null && pathname === "/" && sectionInView);

  return (
    <Link
      href={href}
      aria-current={routeActive ? (pathname === href ? "page" : "location") : undefined}
      data-active={active || undefined}
      className={cn(
        className,
        baseClass,
        active && "text-ink decoration-act",
      )}
    >
      {children}
    </Link>
  );
}
