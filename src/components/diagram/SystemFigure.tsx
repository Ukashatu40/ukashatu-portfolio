import { cn } from "@/lib/cn";
import type { SystemDiagram } from "@/types/diagram";

import { diagramLegend } from "./DiagramPrimitives";
import { TracedDiagram } from "./TracedDiagram";

type Props = {
  diagram: SystemDiagram;
  className?: string;
};

/**
 * A captioned figure. Below the `xs` breakpoint it shows the single-column layout,
 * from `xs` up the wide one, so labels never shrink below a readable size.
 */
export function SystemFigure({ diagram, className }: Props) {
  return (
    <figure className={cn("w-full", className)}>
      <div className="drawing-canvas rounded-card border border-line p-4 sm:p-6">
        <TracedDiagram diagram={diagram} layout={diagram.layouts.narrow} className="xs:hidden" />
        <TracedDiagram
          diagram={diagram}
          layout={diagram.layouts.wide}
          className="mx-auto hidden max-w-[32rem] xs:block"
        />
      </div>
      <figcaption className="mt-3 text-caption text-ink-muted">
        {diagram.caption} {diagramLegend(diagram.nodes, diagram.edges)}
      </figcaption>
    </figure>
  );
}
