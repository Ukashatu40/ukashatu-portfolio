import Link from "next/link";

import { TAccountMark } from "@/components/brand/TAccountMark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getSiteContent } from "@/lib/content";
import { visibleNavigation } from "@/lib/content/navigation";

import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

/** Sticky top bar on a solid background; its hairline appears once the page scrolls. */
export async function SiteHeader() {
  const content = await getSiteContent();
  const site = content.profile;
  const navigation = visibleNavigation(content);
  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="-mx-2 flex min-h-11 min-w-0 items-center gap-2.5 rounded-control px-2 font-semibold"
        >
          <TAccountMark className="text-act" />
          <span className="truncate">{site.name}</span>
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    className="inline-flex min-h-10 items-center rounded-control px-3 text-small text-ink-muted hover:text-ink"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {site.resumeUrl && (
            <div className="ml-2 hidden lg:block">
              <ButtonLink href={site.resumeUrl} variant="secondary" size="sm">
                Résumé
              </ButtonLink>
            </div>
          )}

          <ThemeToggle />
          <MobileMenu items={navigation} resumeUrl={site.resumeUrl} />
        </div>
      </div>
    </header>
  );
}
