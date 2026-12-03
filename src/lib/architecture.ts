import type { DiagramEdge, DiagramLayout, DiagramNode, NodeBox } from "@/types/diagram";
import type { ArchitectureNode, ArchitectureSpec } from "@/types/project";

/**
 * Turns an architecture spec (nodes and order, no coordinates) into drawable layouts.
 * Figures: the flow runs top to bottom with branches to the right. Card previews:
 * three flow nodes left to right with their branches underneath.
 */

export type LaidOutDiagram = {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  /** Flow edge ids in order; the amber trace follows these. */
  trace: string[];
  layout: DiagramLayout;
  /** Nodes drawn without their detail line (too narrow for it). */
  compact: ReadonlySet<string>;
};

const toNode = (node: ArchitectureNode, title = node.title): DiagramNode => ({
  id: node.id,
  kind: node.kind,
  title,
  detail: node.detail ?? "",
  detailIsCode: node.detailIsCode,
});

function branchesByFlowNode(spec: ArchitectureSpec) {
  const map = new Map<string, NonNullable<ArchitectureSpec["branches"]>[number]>();
  for (const branch of spec.branches ?? []) {
    if (map.has(branch.from)) {
      throw new Error(`Architecture node "${branch.from}" has more than one branch; the layout allows one.`);
    }
    if (!spec.flow.some((node) => node.id === branch.from)) {
      throw new Error(`Branch "${branch.node.id}" hangs off unknown node "${branch.from}".`);
    }
    map.set(branch.from, branch);
  }
  return map;
}

type FigureMetrics = { mainWidth: number; branchX: number; branchWidth: number; compactBranches: boolean };

const NODE_HEIGHT = 56;
const ROW_PITCH = 96;

function layoutFigure(spec: ArchitectureSpec, metrics: FigureMetrics): LaidOutDiagram {
  const branches = branchesByFlowNode(spec);
  const hasBranches = branches.size > 0;
  const mainWidth = hasBranches ? metrics.mainWidth : Math.max(metrics.mainWidth, 300);
  const width = hasBranches ? metrics.branchX + metrics.branchWidth : mainWidth;
  const centreX = mainWidth / 2;

  const nodes: DiagramNode[] = [];
  const edges: DiagramEdge[] = [];
  const boxes: Record<string, NodeBox> = {};
  const paths: Record<string, string> = {};
  const compact = new Set<string>();
  const trace: string[] = [];

  spec.flow.forEach((node, index) => {
    const y = index * ROW_PITCH;
    nodes.push(toNode(node));
    boxes[node.id] = { x: 0, y, width: mainWidth, height: NODE_HEIGHT };

    const previous = spec.flow[index - 1];
    if (previous) {
      const id = `${previous.id}->${node.id}`;
      edges.push({ id, from: previous.id, to: node.id, kind: node.via ?? "sync" });
      paths[id] = `M${centreX} ${y - ROW_PITCH + NODE_HEIGHT} V${y}`;
      trace.push(id);
    }

    const branch = branches.get(node.id);
    if (branch) {
      nodes.push(toNode(branch.node));
      boxes[branch.node.id] = { x: metrics.branchX, y, width: metrics.branchWidth, height: NODE_HEIGHT };
      if (metrics.compactBranches) compact.add(branch.node.id);
      const inbound = branch.direction === "in";
      const id = `${node.id}~${branch.node.id}`;
      edges.push({
        id,
        from: inbound ? branch.node.id : node.id,
        to: inbound ? node.id : branch.node.id,
        kind: branch.via,
      });
      const midY = y + NODE_HEIGHT / 2;
      paths[id] = inbound ? `M${metrics.branchX} ${midY} H${mainWidth}` : `M${mainWidth} ${midY} H${metrics.branchX}`;
    }
  });

  const height = (spec.flow.length - 1) * ROW_PITCH + NODE_HEIGHT;
  return { nodes, edges, trace, compact, layout: { width, height, nodes: boxes, edges: paths } };
}

/** Case-study figure from the `xs` breakpoint up. */
export function layoutWideFigure(spec: ArchitectureSpec): LaidOutDiagram {
  return layoutFigure(spec, { mainWidth: 300, branchX: 364, branchWidth: 216, compactBranches: false });
}

/** Case-study figure on small phones: narrower boxes, branches show their title only. */
export function layoutNarrowFigure(spec: ArchitectureSpec): LaidOutDiagram {
  return layoutFigure(spec, { mainWidth: 196, branchX: 220, branchWidth: 120, compactBranches: true });
}

const PREVIEW_NODE = { width: 104, height: 40, gap: 24, branchGap: 36 };

/** Card preview: three flow nodes in a row, each with its branch (if any) underneath. */
export function layoutPreview(spec: ArchitectureSpec): LaidOutDiagram {
  const branches = branchesByFlowNode(spec);
  const ids = spec.preview ?? spec.flow.slice(0, 3).map((node) => node.id);
  const picked = ids.map((id) => {
    const node = spec.flow.find((candidate) => candidate.id === id);
    if (!node) throw new Error(`Preview node "${id}" is not in the flow.`);
    return node;
  });

  const { width: w, height: h, gap, branchGap } = PREVIEW_NODE;
  const nodes: DiagramNode[] = [];
  const edges: DiagramEdge[] = [];
  const boxes: Record<string, NodeBox> = {};
  const paths: Record<string, string> = {};
  const trace: string[] = [];
  const compact = new Set<string>();
  let hasBranchRow = false;

  picked.forEach((node, index) => {
    const x = index * (w + gap);
    nodes.push(toNode(node, node.short ?? node.title));
    boxes[node.id] = { x, y: 0, width: w, height: h };
    compact.add(node.id);

    const previous = picked[index - 1];
    if (previous) {
      const id = `${previous.id}->${node.id}`;
      edges.push({ id, from: previous.id, to: node.id, kind: node.via ?? "sync" });
      paths[id] = `M${x - gap} ${h / 2} H${x}`;
      trace.push(id);
    }

    const branch = branches.get(node.id);
    if (branch) {
      hasBranchRow = true;
      const branchY = h + branchGap;
      nodes.push(toNode(branch.node, branch.node.short ?? branch.node.title));
      boxes[branch.node.id] = { x, y: branchY, width: w, height: h };
      compact.add(branch.node.id);
      const inbound = branch.direction === "in";
      const id = `${node.id}~${branch.node.id}`;
      edges.push({ id, from: inbound ? branch.node.id : node.id, to: inbound ? node.id : branch.node.id, kind: branch.via });
      const cx = x + w / 2;
      paths[id] = inbound ? `M${cx} ${branchY} V${h}` : `M${cx} ${h} V${branchY}`;
    }
  });

  const width = picked.length * w + (picked.length - 1) * gap;
  const height = hasBranchRow ? h * 2 + branchGap : h;
  return { nodes, edges, trace, compact, layout: { width, height, nodes: boxes, edges: paths } };
}
