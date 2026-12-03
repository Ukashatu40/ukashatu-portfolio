import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ListItemForm } from "@/components/admin/ListItemForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/admin";
import {
  adminLists,
  blankListItem,
  isAdminListKey,
} from "@/lib/content/admin-lists";
import { projectPickerOptions } from "@/lib/content/admin-options";

export const metadata: Metadata = { title: "Add" };

export default async function NewListItemPage({
  params,
}: PageProps<"/admin/lists/[list]/new">) {
  await requireAdmin();
  const { list } = await params;
  if (!isAdminListKey(list)) notFound();
  const config = adminLists[list];
  const { projects } = await projectPickerOptions();
  return (
    <>
      <AdminPageHeader title={`Add ${config.noun}`} />
      <ListItemForm
        list={list}
        entity={config.entity}
        noun={config.noun}
        id={null}
        initial={blankListItem[config.entity]}
        projects={projects}
      />
    </>
  );
}
