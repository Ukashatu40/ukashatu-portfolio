import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/auth/admin";
import {
  blankProject,
  projectPickerOptions,
} from "@/lib/content/admin-options";

export const metadata: Metadata = { title: "New project" };

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <AdminPageHeader
        title="New project"
        description="New projects start as drafts. Tick Published when the case study is ready."
      />
      <ProjectForm
        id={null}
        initial={blankProject()}
        options={await projectPickerOptions()}
      />
    </>
  );
}
