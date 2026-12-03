import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OrganisationForm } from "@/components/admin/OrganisationForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/admin";
import { projectPickerOptions } from "@/lib/content/admin-options";
import { adminOrganisation } from "@/lib/content/repository";

export const metadata: Metadata = { title: "Edit experience" };

export default async function EditOrganisationPage({
  params,
}: PageProps<"/admin/experience/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const [organisation, { projects }] = await Promise.all([
    adminOrganisation(id),
    projectPickerOptions(),
  ]);
  if (!organisation) notFound();

  const initial = {
    name: organisation.name,
    projectSlugs: organisation.projectSlugs,
    roles: organisation.roles.map((role) => ({
      title: role.title,
      start: role.start,
      end: role.end,
      location: role.location,
      highlights: role.highlights,
    })),
  };
  return (
    <>
      <AdminPageHeader title={organisation.name} />
      <OrganisationForm
        id={organisation.id}
        initial={initial}
        projects={projects}
      />
    </>
  );
}
