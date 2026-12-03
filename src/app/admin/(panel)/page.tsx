import type { Metadata } from "next";
import Link from "next/link";

import { AdminPageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/admin";
import { adminOverview } from "@/lib/content/repository";

export const metadata: Metadata = { title: "Dashboard" };

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export default async function DashboardPage() {
  const admin = await requireAdmin();
  const overview = await adminOverview();

  const stats = [
    {
      label: "Projects",
      value: overview.projects,
      detail: `${overview.published} published`,
      href: "/admin/projects",
    },
    {
      label: "Organisations",
      value: overview.organisations,
      detail: "in Experience",
      href: "/admin/experience",
    },
    {
      label: "Certifications",
      value: overview.certifications,
      detail: "listed",
      href: "/admin/lists/certifications",
    },
  ];

  return (
    <>
      <AdminPageHeader
        title={`Hello, ${admin.login}`}
        description="Everything on the public site is edited here. Saved changes reach the public site within a few seconds."
      />

      <ul className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <li key={stat.label}>
            <Link
              href={stat.href}
              className="block rounded-card border border-line bg-surface p-5 transition-colors duration-150 hover:border-line-strong"
            >
              <p className="text-caption text-ink-muted">{stat.label}</p>
              <p className="mt-1 font-semiwide text-h2 font-semibold tabular-nums">
                {stat.value}
              </p>
              <p className="text-caption text-ink-muted">{stat.detail}</p>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="recent-title" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="recent-title" className="text-h3 font-semibold">
            Recent activity
          </h2>
          <Link href="/admin/activity" className="inline-flex min-h-6 items-center text-small text-act">
            Full log
          </Link>
        </div>
        {overview.recent.length === 0 ? (
          <p className="mt-4 text-small text-ink-muted">
            Nothing has changed yet.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {overview.recent.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
              >
                <span className="text-small">{entry.summary}</span>
                <span className="text-caption text-ink-muted tabular-nums">
                  {entry.actor} ·{" "}
                  <time dateTime={entry.at.toISOString()}>
                    {timeFormat.format(entry.at)} UTC
                  </time>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
