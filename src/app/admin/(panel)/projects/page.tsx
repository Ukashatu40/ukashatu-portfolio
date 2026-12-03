import { ExternalLink, Pencil, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  deleteProjectAction,
  moveProjectAction,
  toggleProjectFlagAction,
} from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/form";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { MoveButtons, ToggleButton } from "@/components/admin/RowActions";
import { getCategory, provenanceLabels } from "@/content/categories";
import { requireAdmin } from "@/lib/auth/admin";
import { adminProjects } from "@/lib/content/repository";
import { isCategoryId } from "@/content/categories";
import type { Provenance } from "@/types/project";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  await requireAdmin();
  const projects = await adminProjects();

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description="Order here is the order on the site; featured projects are shown first on the home page. Drafts aren't public."
        actions={
          <Link
            href="/admin/projects/new"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-control bg-act px-4 text-small font-semibold text-on-act"
          >
            <Plus aria-hidden="true" className="size-4" />
            New project
          </Link>
        }
      />

      {projects.length === 0 ? (
        <p className="rounded-card border border-dashed border-line px-4 py-10 text-center text-small text-ink-muted">
          No projects yet. Add the first one.
        </p>
      ) : (
        <ol className="divide-y divide-line rounded-card border border-line bg-surface">
          {projects.map((project, index) => (
            <li
              key={project.id}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-3 sm:px-4"
            >
              <span className="w-6 font-mono text-caption text-ink-muted tabular-nums">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1 basis-56">
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="inline-flex min-h-6 items-center font-semibold hover:text-act"
                >
                  {project.title}
                </Link>
                <p className="truncate text-caption text-ink-muted">
                  {[
                    project.year,
                    project.primaryCategory &&
                    isCategoryId(project.primaryCategory)
                      ? getCategory(project.primaryCategory).label
                      : null,
                    project.provenance
                      ? provenanceLabels[project.provenance as Provenance]
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <ToggleButton
                  label={project.published ? "Published" : "Draft"}
                  on={project.published}
                  action={toggleProjectFlagAction.bind(
                    null,
                    project.id,
                    "published",
                    !project.published,
                  )}
                />
                <ToggleButton
                  label="Featured"
                  on={project.featured}
                  action={toggleProjectFlagAction.bind(
                    null,
                    project.id,
                    "featured",
                    !project.featured,
                  )}
                />
              </div>
              <div className="flex items-center">
                <MoveButtons
                  name={project.title}
                  isFirst={index === 0}
                  isLast={index === projects.length - 1}
                  move={(direction) =>
                    moveProjectAction.bind(null, project.id, direction)
                  }
                />
                <Link
                  href={`/admin/projects/${project.id}`}
                  aria-label={`Edit ${project.title}`}
                  title={`Edit ${project.title}`}
                  className="grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-ink"
                >
                  <Pencil aria-hidden="true" className="size-4" />
                </Link>
                {project.published && (
                  <Link
                    href={`/projects/${project.slug}`}
                    target="_blank"
                    aria-label={`View ${project.title} on the site (opens in a new tab)`}
                    title="View on the site"
                    className="grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-ink"
                  >
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </Link>
                )}
                <ConfirmButton
                  compact
                  label={`Delete ${project.title}`}
                  title={`Delete "${project.title}"?`}
                  body="The project and its case study are removed from the site. This can't be undone. To hide it instead, switch it to Draft."
                  confirmLabel="Delete project"
                  onConfirm={deleteProjectAction.bind(null, project.id)}
                />
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
