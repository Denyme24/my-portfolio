import { SketchPaths } from '@/components/sketch/paths';
import { arrowHead, seedFrom, sketch } from '@/lib/sketch';
import { cn } from '@/lib/utils';

type Side = 'left' | 'right' | 'top' | 'bottom';

export type FlowNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
};

export type FlowEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  fromSide?: Side;
  toSide?: Side;
  /** Nudge the label away from its default spot at the edge midpoint. */
  labelDx?: number;
  labelDy?: number;
};

export type FlowSpec = {
  width: number;
  height: number;
  title: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  notes?: { x: number; y: number; text: string }[];
};

function anchor(node: FlowNode, side: Side): [number, number] {
  switch (side) {
    case 'left':
      return [node.x, node.y + node.h / 2];
    case 'right':
      return [node.x + node.w, node.y + node.h / 2];
    case 'top':
      return [node.x + node.w / 2, node.y];
    case 'bottom':
      return [node.x + node.w / 2, node.y + node.h];
  }
}

function defaultSides(a: FlowNode, b: FlowNode): [Side, Side] {
  const dx = b.x + b.w / 2 - (a.x + a.w / 2);
  const dy = b.y + b.h / 2 - (a.y + a.h / 2);
  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx >= 0 ? ['right', 'left'] : ['left', 'right'];
  }
  return dy >= 0 ? ['bottom', 'top'] : ['top', 'bottom'];
}

const horizontal = (side: Side) => side === 'left' || side === 'right';

function edgePath(
  [x1, y1]: [number, number],
  [x2, y2]: [number, number],
  from: Side,
  to: Side,
) {
  if (horizontal(from) && horizontal(to)) {
    const mid = (x1 + x2) / 2;
    return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
  }
  if (!horizontal(from) && !horizontal(to)) {
    const mid = (y1 + y2) / 2;
    return `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
  }
  // Elbow: leave along one axis, arrive along the other.
  return horizontal(from)
    ? `M${x1} ${y1} H${x2} V${y2}`
    : `M${x1} ${y1} V${y2} H${x2}`;
}

const arrival: Record<Side, number> = {
  left: 0,
  right: Math.PI,
  top: Math.PI / 2,
  bottom: -Math.PI / 2,
};

/** A box drawn by hand, with its label. Shared with the mesh diagram. */
export function SketchNode({
  x,
  y,
  w,
  h,
  label,
  sub,
  accent,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  const seed = seedFrom(`${label}-${sub ?? ''}-${x}`);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="fill-bg" />
      <g className={accent ? 'text-sun' : 'text-fg/80'}>
        <SketchPaths
          paths={sketch.rect(x, y, w, h, {
            seed,
            weight: accent ? 1.8 : 1.5,
            roughness: 1.1,
            fill: accent ? 'rgb(var(--sun) / 0.3)' : undefined,
            hachureGap: 6,
          })}
        />
      </g>
      <text
        x={x + w / 2}
        y={y + h / 2 + (sub ? -3 : 5)}
        textAnchor="middle"
        className={cn(
          'font-hand text-[14px] font-bold',
          accent ? 'fill-sun' : 'fill-fg',
        )}
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 15}
          textAnchor="middle"
          className="fill-muted font-hand text-[11.5px]"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

/** Static architecture diagram drawn from a small declarative spec. */
export function FlowDiagram({
  spec,
  className,
}: {
  spec: FlowSpec;
  className?: string;
}) {
  const byId = new Map(spec.nodes.map((node) => [node.id, node]));

  return (
    <svg
      viewBox={`0 0 ${spec.width} ${spec.height}`}
      role="img"
      aria-label={spec.title}
      className={cn('sk-static sk-scroll h-auto w-full', className)}
    >
      {spec.edges.map((edge) => {
        const a = byId.get(edge.from);
        const b = byId.get(edge.to);
        if (!a || !b) return null;
        const [autoFrom, autoTo] = defaultSides(a, b);
        const from = edge.fromSide ?? autoFrom;
        const to = edge.toSide ?? autoTo;
        const start = anchor(a, from);
        const end = anchor(b, to);
        const seed = seedFrom(`${edge.from}-${edge.to}`);
        return (
          <g key={`${edge.from}-${edge.to}`}>
            <g className="text-muted">
              <SketchPaths
                paths={[
                  ...sketch.path(edgePath(start, end, from, to), {
                    seed,
                    weight: 1.4,
                    roughness: 0.6,
                    single: true,
                    dash: edge.dashed ? [5, 5] : undefined,
                  }),
                  ...arrowHead(end[0], end[1], arrival[to], {
                    seed,
                    weight: 1.4,
                  }),
                ]}
              />
            </g>
            {edge.label && (
              <text
                x={(start[0] + end[0]) / 2 + (edge.labelDx ?? 0)}
                y={(start[1] + end[1]) / 2 - 7 + (edge.labelDy ?? 0)}
                textAnchor="middle"
                className="fill-muted font-script text-[16px]"
              >
                {edge.label}
              </text>
            )}
          </g>
        );
      })}

      {spec.nodes.map((node) => (
        <SketchNode key={node.id} {...node} />
      ))}

      {spec.notes?.map((note) => (
        <text
          key={note.text}
          x={note.x}
          y={note.y}
          className="fill-muted font-script text-[17px]"
        >
          {note.text}
        </text>
      ))}
    </svg>
  );
}
