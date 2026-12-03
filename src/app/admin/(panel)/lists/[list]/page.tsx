import { Pencil, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { deleteListItemAction, moveListItemAction } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/form";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { MoveButtons } from "@/components/admin/RowActions";
import { requireAdmin } from "@/lib/auth/admin";
import { adminLists, isAdminListKey } from "@/lib/content/admin-lists";
import { listItems } from "@/lib/content/repository";

export async function generateMetadata({
  params,
}: PageProps<"/admin/lists/[list]">): Promise<Metadata> {
  const { list } = await params;
  return { title: isAdminListKey(list) ? adminLists[list].title : "Not found" };
}

export default async function ListPage({
  params,
}: PageProps<"/admin/lists/[list]">) {
  await requireAdmin();
  const { list } = await params;
  if (!isAdminListKey(list)) notFound();
  const config = adminLists[list];
  const items = await listItems(config.entity);

  return (
    <>
      <AdminPageHeader
        title={config.title}
        description={config.description}
        actions={
          <Link
            href={`/admin/lists/${list}/new`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-control bg-act px-4 text-small font-semibold text-on-act"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add {config.noun}
          </Link>
        }
      />
      {items.length === 0 ? (
        <p className="rounded-card border border-dashed border-line px-4 py-10 text-center text-small text-ink-muted">
          Nothing here yet. Its section on the site is hidden while the list is
          empty.
        </p>
      ) : (
        <ol className="divide-y divide-line rounded-card border border-line bg-surface">
          {items.map((item, index) => {
            const { name, detail } = config.describe(item);
            return (
              <li
                key={item.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-3 sm:px-4"
              >
                <div className="min-w-0 flex-1 basis-56">
                  <Link
                    href={`/admin/lists/${list}/${item.id}`}
                    className="inline-flex min-h-6 items-center font-semibold hover:text-act"
                  >
                    {name}
                  </Link>
                  <p className="line-clamp-1 text-caption text-ink-muted">
                    {detail}
                  </p>
                </div>
                <div className="flex items-center">
                  <MoveButtons
                    name={name}
                    isFirst={index === 0}
                    isLast={index === items.length - 1}
                    move={(direction) =>
                      moveListItemAction.bind(
                        null,
                        config.entity,
                        item.id,
                        direction,
                      )
                    }
                  />
                  <Link
                    href={`/admin/lists/${list}/${item.id}`}
                    aria-label={`Edit ${name}`}
                    title={`Edit ${name}`}
                    className="grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-ink"
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </Link>
                  <ConfirmButton
                    compact
                    label={`Delete ${name}`}
                    title={`Delete "${name}"?`}
                    body="It is removed from the site. This can't be undone."
                    confirmLabel="Delete"
                    onConfirm={deleteListItemAction.bind(
                      null,
                      config.entity,
                      item.id,
                    )}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
