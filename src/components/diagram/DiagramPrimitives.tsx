import type { DiagramEdgeKind, DiagramNode, DiagramNodeKind, NodeBox } from "@/types/diagram";

/**
 * Presentational SVG pieces of the diagram language (design doc §10).
 * No hooks or state, so they render identically on the server and inside client figures.
 */

const NODE_RADIUS = 6;

export function ArrowMarker({ id }: { id: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 8 8"
      refX="8"
      refY="4"
      markerWidth="8"
      markerHeight="8"
      markerUnits="userSpaceOnUse"
      orient="auto-start-reverse"
    >
      <path d="M0 0 L8 4 L0 8 z" fill="var(--data)" />
    </marker>
  );
}

export function DiagramEdgePath({
  d,
  kind,
  markerId,
}: {
  d: string;
  kind: DiagramEdgeKind;
  markerId: string;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke="var(--data)"
      strokeWidth={1.5}
      strokeDasharray={kind === "async" ? "4 4" : undefined}
      markerEnd={`url(#${markerId})`}
    />
  );
}

/** Shape details that tell node kinds apart without relying on colour. */
function KindDetail({ node, box }: { node: DiagramNode; box: NodeBox }) {
  const { x, y, width, height } = box;

  switch (node.kind) {
    case "ui": {
      // A filled window bar: a user-facing surface. Filled, not a lone rule, so it reads as
      // deliberate notation rather than a rendering glitch.
      const r = NODE_RADIUS;
      const left = x + 0.5;
      const right = x + width - 0.5;
      const top = y + 0.5;
      const bar = y + 8;
      return (
        <path
          d={`M ${left} ${bar} V ${top + r} A ${r} ${r} 0 0 1 ${left + r} ${top} H ${right - r} A ${r} ${r} 0 0 1 ${right} ${top + r} V ${bar} Z`}
          fill="var(--line-strong)"
          stroke="var(--line-strong)"
          strokeWidth={1}
        />
      );
    }
    case "store":
      // Double top rule: a data store.
      return <line x1={x + 1} x2={x + width - 1} y1={y + 4} y2={y + 4} stroke="var(--line-strong)" strokeWidth={1} />;
    case "queue": {
      // Segmented bottom edge: a queue or topic.
      const ticks: number[] = [];
      for (let tx = x + 12; tx < x + width - 8; tx += 12) ticks.push(tx);
      return (
        <g stroke="var(--line)" strokeWidth={1}>
          {ticks.map((tx) => (
            <line key={tx} x1={tx} x2={tx} y1={y + height - 6} y2={y + height} />
          ))}
        </g>
      );
    }
    default:
      return null;
  }
}

type NodeShapeProps = {
  node: DiagramNode;
  box: NodeBox;
  /** Title only, vertically centred (small boxes and card previews). */
  compact?: boolean;
  /** Centre the title horizontally (card previews). */
  centred?: boolean;
  titleSize?: number;
};

export function DiagramNodeShape({ node, box, compact = false, centred = false, titleSize = 14 }: NodeShapeProps) {
  const { x, y, width, height } = box;
  const isExternal = node.kind === "external";
  const showDetail = !compact && node.detail.length > 0;
  const titleX = centred ? x + width / 2 : x + 16;
  const titleY = showDetail ? y + 26 : y + height / 2 + titleSize * 0.35;

  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={width - 1}
        height={height - 1}
        rx={NODE_RADIUS}
        fill={isExternal ? "transparent" : "var(--raised)"}
        stroke="var(--line-strong)"
        strokeWidth={1}
        strokeDasharray={isExternal ? "5 4" : undefined}
      />
      <KindDetail node={node} box={box} />
      <text
        x={titleX}
        y={titleY}
        fill="var(--ink)"
        fontSize={titleSize}
        fontWeight={600}
        textAnchor={centred ? "middle" : undefined}
      >
        {node.title}
      </text>
      {showDetail && (
        <text
          x={x + 16}
          y={y + 44}
          fill="var(--ink-muted)"
          fontSize={node.detailIsCode ? 11.5 : 12}
          fontFamily={node.detailIsCode ? "var(--font-mono)" : undefined}
        >
          {node.detail}
        </text>
      )}
    </g>
  );
}

/** Centre of the status dot in a node's top-right corner. */
export function statusDotCentre(box: NodeBox) {
  return { cx: box.x + box.width - 14, cy: box.y + 14 };
}

/**
 * The caption sentence that explains the notation, listing only the marks a diagram uses,
 * so nobody has to guess what a bar or a dashed box means.
 */
export function diagramLegend(nodes: readonly { kind: DiagramNodeKind }[], edges: readonly { kind: DiagramEdgeKind }[]) {
  const kinds = new Set(nodes.map((node) => node.kind));
  const parts: string[] = [];
  if (edges.some((edge) => edge.kind === "async")) parts.push("dashed lines are asynchronous");
  if (kinds.has("external")) parts.push("dashed boxes are outside services");
  if (kinds.has("ui")) parts.push("a filled top bar marks an interface");
  if (kinds.has("store")) parts.push("a double top edge marks a data store");
  if (kinds.has("queue")) parts.push("a notched bottom edge marks a queue or topic");
  if (parts.length === 0) return "";
  const sentence = parts.join("; ");
  return `${sentence.charAt(0).toUpperCase()}${sentence.slice(1)}.`;
}
