import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ListItemForm } from "@/components/admin/ListItemForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/admin";
import {
  adminLists,
  isAdminListKey,
  rowToListValues,
} from "@/lib/content/admin-lists";
import { projectPickerOptions } from "@/lib/content/admin-options";
import { listItem } from "@/lib/content/repository";

export const metadata: Metadata = { title: "Edit" };

export default async function EditListItemPage({
  params,
}: PageProps<"/admin/lists/[list]/[id]">) {
  await requireAdmin();
  const { list, id } = await params;
  if (!isAdminListKey(list)) notFound();
  const config = adminLists[list];
  const [item, { projects }] = await Promise.all([
    listItem(config.entity, id),
    projectPickerOptions(),
  ]);
  if (!item) notFound();
  const values = rowToListValues(config.entity, item);
  return (
    <>
      <AdminPageHeader
        title={config.describe(item).name}
        description={config.title}
      />
      <ListItemForm
        list={list}
        entity={config.entity}
        noun={config.noun}
        id={item.id}
        initial={values}
        projects={projects}
      />
    </>
  );
}
