import type { CSSProperties } from "react";

import type { LaidOutDiagram } from "@/lib/architecture";
import { cn } from "@/lib/cn";

import { ArrowMarker, DiagramEdgePath, DiagramNodeShape } from "./DiagramPrimitives";

type Props = {
  diagram: LaidOutDiagram;
  /** Unique per page: used for the arrowhead marker id. */
  id: string;
  /** Accessible summary. Omit when the drawing is decorative next to text that says the same. */
  label?: string;
  variant?: "figure" | "preview";
  className?: string;
};

/**
 * Server-rendered system drawing. The amber trace is pure CSS: it draws along the flow
 * when the nearest `.group` ancestor is hovered or contains focus (see globals.css),
 * and appears without animation under reduced motion.
 */
export function StaticDiagram({ diagram, id, label, variant = "figure", className }: Props) {
  const { layout, nodes, edges, trace, compact } = diagram;
  const markerId = `${id}-arrow`;
  const edgeKinds = new Map(edges.map((edge) => [edge.id, edge.kind]));
  const preview = variant === "preview";
  const pad = 2;

  return (
    <svg
      viewBox={`${-pad} ${-pad} ${layout.width + pad * 2} ${layout.height + pad * 2}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("h-auto w-full overflow-visible font-sans", className)}
    >
      <defs>
        <ArrowMarker id={markerId} />
      </defs>

      {edges.map((edge) => {
        const d = layout.edges[edge.id];
        return d ? <DiagramEdgePath key={edge.id} d={d} kind={edge.kind} markerId={markerId} /> : null;
      })}
      {nodes.map((node) => {
        const box = layout.nodes[node.id];
        return box ? (
          <DiagramNodeShape
            key={node.id}
            node={node}
            box={box}
            compact={compact.has(node.id)}
            centred={preview}
            titleSize={preview ? 12.5 : compact.has(node.id) ? 13 : 14}
          />
        ) : null;
      })}

      <g aria-hidden="true" fill="none" stroke="var(--act)" strokeWidth={2} strokeLinecap="round">
        {trace.map((edgeId, index) => {
          const d = layout.edges[edgeId];
          if (!d) return null;
          const style = { "--trace-index": index } as CSSProperties;
          return edgeKinds.get(edgeId) === "async" ? (
            <path key={edgeId} d={d} strokeDasharray="4 4" className="trace-fade" style={style} />
          ) : (
            <path key={edgeId} d={d} pathLength={1} className="trace-draw" style={style} />
          );
        })}
      </g>
    </svg>
  );
}
