import { Pencil, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  deleteOrganisationAction,
  moveOrganisationAction,
} from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/form";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { MoveButtons } from "@/components/admin/RowActions";
import { requireAdmin } from "@/lib/auth/admin";
import { adminOrganisations } from "@/lib/content/repository";

export const metadata: Metadata = { title: "Experience" };

export default async function ExperiencePage() {
  await requireAdmin();
  const organisations = await adminOrganisations();

  return (
    <>
      <AdminPageHeader
        title="Experience"
        description="Organisations in the order the timeline shows them, each with one or more roles."
        actions={
          <Link
            href="/admin/experience/new"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-control bg-act px-4 text-small font-semibold text-on-act"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add organisation
          </Link>
        }
      />
      {organisations.length === 0 ? (
        <p className="rounded-card border border-dashed border-line px-4 py-10 text-center text-small text-ink-muted">
          No experience yet. The Experience section is hidden until you add
          some.
        </p>
      ) : (
        <ol className="divide-y divide-line rounded-card border border-line bg-surface">
          {organisations.map((organisation, index) => (
            <li
              key={organisation.id}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-3 sm:px-4"
            >
              <div className="min-w-0 flex-1 basis-56">
                <Link
                  href={`/admin/experience/${organisation.id}`}
                  className="inline-flex min-h-6 items-center font-semibold hover:text-act"
                >
                  {organisation.name}
                </Link>
                <ul className="text-caption text-ink-muted">
                  {organisation.roles.map((role) => (
                    <li key={role.id}>
                      {role.title} · {role.start} – {role.end ?? "Present"}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center">
                <MoveButtons
                  name={organisation.name}
                  isFirst={index === 0}
                  isLast={index === organisations.length - 1}
                  move={(direction) =>
                    moveOrganisationAction.bind(
                      null,
                      organisation.id,
                      direction,
                    )
                  }
                />
                <Link
                  href={`/admin/experience/${organisation.id}`}
                  aria-label={`Edit ${organisation.name}`}
                  title={`Edit ${organisation.name}`}
                  className="grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-ink"
                >
                  <Pencil aria-hidden="true" className="size-4" />
                </Link>
                <ConfirmButton
                  compact
                  label={`Delete ${organisation.name}`}
                  title={`Delete "${organisation.name}"?`}
                  body="The organisation and all its roles are removed from Experience. This can't be undone."
                  confirmLabel="Delete"
                  onConfirm={deleteOrganisationAction.bind(
                    null,
                    organisation.id,
                  )}
                />
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
