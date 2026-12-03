import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/auth/admin";
import { projectPickerOptions } from "@/lib/content/admin-options";
import { adminProject } from "@/lib/content/repository";

export async function generateMetadata({
  params,
}: PageProps<"/admin/projects/[id]">): Promise<Metadata> {
  await requireAdmin();
  const project = await adminProject((await params).id);
  return { title: project ? `Edit ${project.values.title}` : "Not found" };
}

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export default async function EditProjectPage({
  params,
}: PageProps<"/admin/projects/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const [project, options] = await Promise.all([
    adminProject(id),
    projectPickerOptions(),
  ]);
  if (!project) notFound();

  return (
    <>
      <AdminPageHeader
        title={project.values.title}
        description={`Last saved ${timeFormat.format(project.updatedAt)} UTC.`}
      />
      <ProjectForm
        id={project.id}
        initial={project.values}
        options={options}
      />
    </>
  );
}
