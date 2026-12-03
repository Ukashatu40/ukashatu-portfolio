import Image from "next/image";

import { StaticDiagram } from "@/components/diagram/StaticDiagram";
import { layoutPreview } from "@/lib/architecture";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/project";

/**
 * The card's visual: the project's own architecture, drawn small. A cover image is used
 * only if a project has one; nothing is invented when neither exists.
 */
export function ProjectPreview({ project, className }: { project: Project; className?: string }) {
  const { architecture, coverImage } = project;
  const diagram = !coverImage && architecture ? layoutPreview(architecture) : null;

  return (
    <div className={cn("drawing-canvas grid place-items-center overflow-hidden", !coverImage && "p-4", className)}>
      {coverImage ? (
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          width={coverImage.width}
          height={coverImage.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover object-top"
        />
      ) : diagram ? (
        <StaticDiagram
          diagram={diagram}
          id={`preview-${project.slug}`}
          label={`Architecture preview: ${diagram.nodes.map((node) => node.title).join(", ")}`}
          variant="preview"
          className="max-h-full w-[88%] max-w-[24rem]"
        />
      ) : null}
    </div>
  );
}
