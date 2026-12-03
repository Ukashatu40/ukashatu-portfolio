/**
 * Diagram language (docs/portfolio-design-direction.md §10).
 * Diagrams are data: nodes, edges and one layout per breakpoint, rendered to inline SVG.
 */

export type DiagramNodeKind = "service" | "store" | "queue" | "external" | "ui";

export type DiagramNode = {
  id: string;
  kind: DiagramNodeKind;
  title: string;
  /** The verified mechanism this component is responsible for. */
  detail: string;
  /** Render `detail` in the monospace face because it is literally code. */
  detailIsCode?: boolean;
};

export type DiagramEdgeKind = "sync" | "async";

export type DiagramEdge = {
  id: string;
  from: string;
  to: string;
  kind: DiagramEdgeKind;
};

export type NodeBox = { x: number; y: number; width: number; height: number };

export type DiagramLayout = {
  width: number;
  height: number;
  nodes: Record<string, NodeBox>;
  /** SVG path data for each edge, keyed by edge id. */
  edges: Record<string, string>;
};

export type SystemDiagram = {
  id: string;
  /** Short accessible summary of what the drawing shows. */
  summary: string;
  caption: string;
  nodes: readonly DiagramNode[];
  edges: readonly DiagramEdge[];
  /** Edge ids in the order the highlighted request travels. */
  trace: readonly string[];
  layouts: {
    /** Below the `xs` breakpoint: one column. */
    narrow: DiagramLayout;
    /** From the `xs` breakpoint up. */
    wide: DiagramLayout;
  };
};
