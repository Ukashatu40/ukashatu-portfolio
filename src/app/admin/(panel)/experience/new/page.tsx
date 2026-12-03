import type { Metadata } from "next";

import { OrganisationForm } from "@/components/admin/OrganisationForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/admin";
import { projectPickerOptions } from "@/lib/content/admin-options";

export const metadata: Metadata = { title: "Add organisation" };

export default async function NewOrganisationPage() {
  await requireAdmin();
  const { projects } = await projectPickerOptions();
  return (
    <>
      <AdminPageHeader title="Add organisation" />
      <OrganisationForm
        id={null}
        initial={{
          name: "",
          projectSlugs: [],
          roles: [
            { title: "", start: "", end: null, location: "", highlights: [] },
          ],
        }}
        projects={projects}
      />
    </>
  );
}
