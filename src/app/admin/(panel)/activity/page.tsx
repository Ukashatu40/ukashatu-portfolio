import type { Metadata } from "next";
import Link from "next/link";

import { AdminPageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/admin";
import { adminAuditLog } from "@/lib/content/repository";

export const metadata: Metadata = { title: "Activity" };

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export default async function ActivityPage({
  searchParams,
}: PageProps<"/admin/activity">) {
  await requireAdmin();
  const raw = (await searchParams).page;
  const page = Math.max(
    0,
    Number.parseInt(typeof raw === "string" ? raw : "0", 10) || 0,
  );
  const { entries, total, pageSize } = await adminAuditLog(page);
  const lastPage = Math.max(0, Math.ceil(total / pageSize) - 1);

  return (
    <>
      <AdminPageHeader
        title="Activity"
        description="Every change and sign-in, newest first. Entries are kept, never edited."
      />
      {entries.length === 0 ? (
        <p className="text-small text-ink-muted">No activity on this page.</p>
      ) : (
        <div className="overflow-x-auto rounded-card border border-line bg-surface">
          <table className="w-full min-w-[36rem] text-left text-small">
            <caption className="sr-only">Activity, page {page + 1}</caption>
            <thead className="border-b border-line text-caption text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">
                  When (UTC)
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Who
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  What
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td className="px-4 py-2.5 whitespace-nowrap text-ink-muted tabular-nums">
                    <time dateTime={entry.at.toISOString()}>
                      {timeFormat.format(entry.at)}
                    </time>
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    {entry.actor}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={
                        entry.action === "denied" ? "text-fault" : undefined
                      }
                    >
                      {entry.summary}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {lastPage > 0 && (
        <nav
          aria-label="Pages"
          className="mt-6 flex items-center justify-between text-small"
        >
          {page > 0 ? (
            <Link
              href={`/admin/activity?page=${page - 1}`}
              className="inline-flex min-h-10 items-center text-act"
            >
              Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="text-ink-muted">
            Page {page + 1} of {lastPage + 1}
          </span>
          {page < lastPage ? (
            <Link
              href={`/admin/activity?page=${page + 1}`}
              className="inline-flex min-h-10 items-center text-act"
            >
              Older
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </>
  );
}
