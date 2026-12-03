import { ImageResponse } from "next/og";

import { OgCard, ogColors, ogSize } from "@/components/og/OgCard";
import { getCategory } from "@/content/categories";
import { getCatalogue } from "@/lib/projects";
import { getTechnology } from "@/lib/tech";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const { projects } = await getCatalogue();
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, catalogue] = await Promise.all([params, getCatalogue()]);
  const project = catalogue.getProject(slug);
  const title = project?.title ?? "Project not found";
  const footer = !project
    ? "Projects"
    : project.primaryCategory
      ? `Case study · ${getCategory(project.primaryCategory).label}`
      : "Case study";
  const technologies = project ? project.technologies.slice(0, 5).map((tech) => getTechnology(tech).name) : [];

  return new ImageResponse(
    <OgCard footer={footer}>
      <div style={{ display: "flex", fontSize: 68, lineHeight: 1.08, letterSpacing: -1.2, maxWidth: 1000 }}>{title}</div>
      {project && (
        <div style={{ display: "flex", marginTop: 24, fontSize: 28, lineHeight: 1.4, color: ogColors.inkMuted, maxWidth: 980 }}>
          {project.shortDescription}
        </div>
      )}
      {technologies.length > 0 && (
        <div style={{ display: "flex", gap: 12, marginTop: 36 }}>
          {technologies.map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                border: `1px solid ${ogColors.lineStrong}`,
                borderRadius: 8,
                padding: "8px 16px",
                fontSize: 22,
                color: ogColors.ink,
                background: ogColors.surface,
              }}
            >
              {name}
            </div>
          ))}
        </div>
      )}
    </OgCard>,
    size,
  );
}
