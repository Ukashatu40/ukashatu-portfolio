import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { TAccountMark } from "@/components/brand/TAccountMark";
import { getSiteContent } from "@/lib/content";
import { visibleNavigation } from "@/lib/content/navigation";
import { formatDate } from "@/lib/format";

const linkClass =
  "inline-flex min-h-9 items-center gap-1 text-small text-ink-muted transition-colors duration-150 hover:text-ink";

export async function SiteFooter() {
  const content = await getSiteContent();
  const { profile: site, contactLinks, updatedAt } = content;
  return (
    <footer className="border-t border-line">
      <div className="page-container grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
        <div className="sm:col-span-2 md:col-span-6">
          <Link href="/" className="-mx-2 inline-flex min-h-11 items-center gap-2.5 rounded-control px-2 font-semibold">
            <TAccountMark className="text-act" />
            {site.name}
          </Link>
          <p className="mt-2 max-w-[38ch] text-small text-ink-muted">
            {site.role}, focused on {site.focus.toLowerCase()}.
            {site.location && <> Based in {site.location}.</>}
          </p>
          {site.resumeUrl && (
            <a href={site.resumeUrl} className={`${linkClass} mt-3 font-semibold text-ink`}>
              Résumé
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
            </a>
          )}
        </div>

        <nav aria-labelledby="footer-site" className="md:col-span-3">
          <p id="footer-site" className="text-caption text-ink-muted">
            On this site
          </p>
          <ul className="mt-2 space-y-0.5">
            {visibleNavigation(content).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p id="footer-elsewhere" className="text-caption text-ink-muted">
            Get in touch
          </p>
          <ul aria-labelledby="footer-elsewhere" className="mt-2 space-y-0.5">
            {contactLinks.map((link) => (
              <li key={link.kind}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="page-container flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-6 text-caption text-ink-muted">
        <p>
          Last updated <time dateTime={updatedAt.slice(0, 10)}>{formatDate(updatedAt)}</time>
        </p>
        <a href="#main" className="inline-flex min-h-9 items-center gap-1.5 transition-colors duration-150 hover:text-ink">
          Back to top
          <ArrowUp aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
        </a>
      </div>
    </footer>
  );
}
