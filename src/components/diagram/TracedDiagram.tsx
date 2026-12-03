import type { CSSProperties } from "react";
import { useId } from "react";

import { cn } from "@/lib/cn";
import type { DiagramLayout, SystemDiagram } from "@/types/diagram";

import { ArrowMarker, DiagramEdgePath, DiagramNodeShape, statusDotCentre } from "./DiagramPrimitives";

const TRACE_START = 0.45; // seconds before the first segment draws
const SEGMENT_DURATION = 0.22;
const SEGMENT_GAP = 0.06;

type Props = {
  diagram: SystemDiagram;
  layout: DiagramLayout;
  className?: string;
};

/**
 * Draws a system diagram and traces its request path in amber once, on load
 * (the site's one self-starting animation, design doc §11).
 * Pure CSS keyframes (`.intro-draw`, `.intro-fade` in globals.css): no animation library and
 * no client JavaScript, so it plays even before hydration. Under reduced motion the trace
 * appears in its final state immediately.
 */
export function TracedDiagram({ diagram, layout, className }: Props) {
  const uid = useId();
  const markerId = `${uid}-arrow`;
  const titleId = `${uid}-title`;

  const edgesById = new Map(diagram.edges.map((edge) => [edge.id, edge]));

  const segmentDelay = (index: number) => TRACE_START + index * (SEGMENT_DURATION + SEGMENT_GAP);

  // A node is "confirmed" when the trace arrives at it; the first node confirms at the start.
  const confirmAt = new Map<string, number>();
  const firstEdge = edgesById.get(diagram.trace[0] ?? "");
  if (firstEdge) confirmAt.set(firstEdge.from, TRACE_START - 0.15);
  diagram.trace.forEach((edgeId, index) => {
    const edge = edgesById.get(edgeId);
    if (edge) confirmAt.set(edge.to, segmentDelay(index) + SEGMENT_DURATION);
  });

  const pad = 2;

  return (
    <svg
        role="img"
        aria-labelledby={titleId}
        viewBox={`${-pad} ${-pad} ${layout.width + pad * 2} ${layout.height + pad * 2}`}
        className={cn("h-auto w-full overflow-visible font-sans", className)}
      >
        <title id={titleId}>{diagram.summary}</title>
        <defs>
          <ArrowMarker id={markerId} />
        </defs>

        {/* Base drawing: edges first so nodes sit on top of line ends. */}
        {diagram.edges.map((edge) => {
          const d = layout.edges[edge.id];
          return d ? <DiagramEdgePath key={edge.id} d={d} kind={edge.kind} markerId={markerId} /> : null;
        })}
        {diagram.nodes.map((node) => {
          const box = layout.nodes[node.id];
          return box ? <DiagramNodeShape key={node.id} node={node} box={box} /> : null;
        })}

        {/* Trace overlay. Dashed (async) segments fade in, because pathLength would erase the dash. */}
        <g aria-hidden="true" fill="none" stroke="var(--act)" strokeWidth={2} strokeLinecap="round">
          {diagram.trace.map((edgeId, index) => {
            const d = layout.edges[edgeId];
            const edge = edgesById.get(edgeId);
            if (!d || !edge) return null;
            const style = { animationDelay: `${segmentDelay(index)}s` } as CSSProperties;

            return edge.kind === "async" ? (
              <path key={edgeId} d={d} strokeDasharray="4 4" className="intro-fade" style={style} />
            ) : (
              <path key={edgeId} d={d} pathLength={1} className="intro-draw" style={style} />
            );
          })}
        </g>

        {/* Status dots: grey until the trace reaches the node, then green. */}
        <g aria-hidden="true">
          {diagram.nodes.map((node) => {
            const box = layout.nodes[node.id];
            if (!box) return null;
            const { cx, cy } = statusDotCentre(box);
            const at = confirmAt.get(node.id);
            return (
              <g key={node.id}>
                <circle cx={cx} cy={cy} r={3.5} fill="var(--line-strong)" />
                {at !== undefined && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={3.5}
                    fill="var(--ok)"
                    className="intro-fade intro-fade-quick"
                    style={{ animationDelay: `${at}s` }}
                  />
                )}
              </g>
            );
          })}
        </g>
    </svg>
  );
}
