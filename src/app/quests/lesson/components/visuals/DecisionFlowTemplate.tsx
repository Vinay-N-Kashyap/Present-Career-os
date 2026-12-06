import React from 'react';
import type {
  DecisionFlowNode,
  DecisionFlowEdge,
  DecisionFlowStep,
  DecisionNodeShape,
  VisualTone,
} from '@/lib/types/lessonVisual';
import {
  getToneColor,
  getToneBg,
  getToneTextColor,
  RenderWithFaintSpaces,
} from './visualTokens';

export interface DecisionFlowTemplateProps {
  nodes: DecisionFlowNode[];
  edges: DecisionFlowEdge[];
  step: DecisionFlowStep;
  highlightedLabel?: string | null;
  onShapeTap?: (label: string) => void;
  showSpaces?: boolean;
}

interface PositionedNode {
  node: DecisionFlowNode;
  col: number;
  row: number;
  cx: number;
  cy: number;
  w: number;
  h: number;
  shape: DecisionNodeShape;
}

function getEdgeToneColor(label?: string, isActive?: boolean): string {
  if (isActive) return 'var(--accent)';
  const low = (label || '').trim().toLowerCase();
  if (/^(yes|true|pass|valid|ok|allow)/.test(low)) return 'var(--success)';
  if (/^(no|false|fail|error|reject|deny|retry)/.test(low)) return 'var(--coral)';
  return 'var(--border)';
}

function computeDecisionLayout(
  nodes: DecisionFlowNode[],
  edges: DecisionFlowEdge[]
): { positioned: Map<string, PositionedNode>; width: number; height: number } {
  const safeNodes = Array.isArray(nodes) ? nodes.slice(0, 6) : [];
  const nodeIds = new Set(safeNodes.map((n) => n.id));
  const outMap = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  for (const n of safeNodes) {
    outMap.set(n.id, []);
    inDegree.set(n.id, 0);
  }
  for (const e of edges) {
    if (!e.isLoop && nodeIds.has(e.from) && nodeIds.has(e.to) && e.from !== e.to) {
      outMap.get(e.from)!.push(e.to);
      inDegree.set(e.to, (inDegree.get(e.to) || 0) + 1);
    }
  }

  // BFS topological rank (ignoring cycle back-edges)
  const colMap = new Map<string, number>();
  const visited = new Set<string>();
  const roots = safeNodes.filter((n) => (inDegree.get(n.id) || 0) === 0);
  const queue: Array<{ id: string; col: number }> = (roots.length > 0 ? roots : safeNodes.slice(0, 1)).map(
    (n) => ({ id: n.id, col: 0 })
  );

  for (const r of queue) {
    colMap.set(r.id, 0);
    visited.add(r.id);
  }

  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const nxt of outMap.get(cur.id) || []) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        colMap.set(nxt, cur.col + 1);
        queue.push({ id: nxt, col: cur.col + 1 });
      }
    }
  }

  let maxCol = 0;
  for (const n of safeNodes) {
    if (!colMap.has(n.id)) {
      colMap.set(n.id, safeNodes.indexOf(n));
    }
    maxCol = Math.max(maxCol, colMap.get(n.id) || 0);
  }

  const colGroups = new Map<number, DecisionFlowNode[]>();
  for (const n of safeNodes) {
    const c = colMap.get(n.id) || 0;
    const grp = colGroups.get(c) || [];
    grp.push(n);
    colGroups.set(c, grp);
  }

  const maxRows = Math.max(1, ...Array.from(colGroups.values()).map((g) => g.length));
  const numCols = Math.max(1, maxCol + 1);
  const width = Math.max(520, numCols * 145 + 40);
  const height = Math.max(230, maxRows * 105 + 65);

  const positioned = new Map<string, PositionedNode>();
  const xStep = width / (numCols + 0.35);

  for (const [col, grp] of colGroups.entries()) {
    const cx = 75 + col * (numCols === 1 ? 0 : (width - 150) / Math.max(1, numCols - 1));
    const ySpan = height - 85;
    grp.forEach((node, rowIdx) => {
      const cy =
        grp.length === 1
          ? height / 2 - 10
          : 55 + (rowIdx * ySpan) / Math.max(1, grp.length - 1);
      const outCount = (outMap.get(node.id) || []).length;
      const shape: DecisionNodeShape =
        node.shape || (outCount >= 2 ? 'decision' : 'process');
      const w = shape === 'decision' ? 116 : shape === 'connector' ? 48 : 112;
      const h = shape === 'decision' ? 68 : shape === 'connector' ? 48 : 48;
      positioned.set(node.id, {
        node,
        col,
        row: rowIdx,
        cx: numCols === 1 ? width / 2 : cx,
        cy,
        w,
        h,
        shape,
      });
    });
  }
  void xStep;

  return { positioned, width, height };
}

export function DecisionFlowTemplate({
  nodes = [],
  edges = [],
  step,
  highlightedLabel,
  onShapeTap,
  showSpaces,
}: DecisionFlowTemplateProps): React.ReactElement {
  const normalizedEdges: DecisionFlowEdge[] = (edges || []).map((e: any) =>
    Array.isArray(e)
      ? { from: String(e[0]), to: String(e[1]) }
      : { from: String(e.from), to: String(e.to), label: e.label, isLoop: e.isLoop }
  );

  const { positioned, width, height } = computeDecisionLayout(nodes, normalizedEdges);
  const activeNodeId = step?.activeNodeId;
  const visitedSet = new Set(step?.visitedNodeIds || []);
  const activeEdge = step?.activeEdge;

  return (
    <div
      className="visual-decision-flow-container"
      data-testid="decision-flow-template-root"
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '8px 4px',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        .visual-decision-flow-container * {
          box-sizing: border-box;
        }
        @keyframes dfFlowDash {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .df-edge-active {
          stroke-dasharray: 7 5;
          animation: dfFlowDash 0.9s linear infinite;
        }
        .df-node-group {
          transition: transform 250ms ease, opacity 250ms ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .df-edge-active {
            animation: none !important;
          }
          .df-node-group {
            transition: none !important;
          }
        }
      `}</style>

      {step?.branchLabel && (
        <div
          data-testid="decision-flow-branch-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '3px 10px',
            borderRadius: '999px',
            fontSize: '11.5px',
            fontWeight: 700,
            fontFamily: 'var(--font-mono, monospace)',
            background: getToneBg(step.tone || 'data'),
            color: getToneTextColor(step.tone || 'data'),
            border: `1px solid ${getToneColor(step.tone || 'data')}`,
          }}
        >
          <span aria-hidden="true">◆</span>
          <RenderWithFaintSpaces text={step.branchLabel} showSpaces={showSpaces} />
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{
          width: '100%',
          maxHeight: '250px',
          overflow: 'visible',
          display: 'block',
        }}
        aria-label="decision flowchart"
      >
        <defs>
          <marker
            id="df-arrow-default"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--border)" />
          </marker>
          <marker
            id="df-arrow-active"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker
            id="df-arrow-yes"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--success)" />
          </marker>
          <marker
            id="df-arrow-no"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--coral)" />
          </marker>
        </defs>

        {/* Render Edges (forward curves + loop-back arcs) */}
        {normalizedEdges.map((edge, idx) => {
          const fromP = positioned.get(edge.from);
          const toP = positioned.get(edge.to);
          if (!fromP || !toP) return null;

          const isActive =
            Boolean(activeEdge && activeEdge[0] === edge.from && activeEdge[1] === edge.to);
          const isLoopBack = Boolean(edge.isLoop || toP.col <= fromP.col);

          let pathD = '';
          let labelX = (fromP.cx + toP.cx) / 2;
          let labelY = (fromP.cy + toP.cy) / 2 - 8;

          if (isLoopBack) {
            const x1 = fromP.cx;
            const y1 = fromP.cy + fromP.h / 2;
            const x2 = toP.cx;
            const y2 = toP.cy + toP.h / 2 + 2;
            const arcY = Math.max(y1, y2) + 42;
            pathD = `M ${x1} ${y1} C ${x1} ${arcY}, ${x2} ${arcY}, ${x2} ${y2}`;
            labelX = (x1 + x2) / 2;
            labelY = arcY - 12;
          } else {
            const x1 = fromP.cx + fromP.w / 2;
            const y1 = fromP.cy;
            const x2 = toP.cx - toP.w / 2 - 3;
            const y2 = toP.cy;
            const dx = (x2 - x1) * 0.45;
            pathD = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
            labelX = (x1 + x2) / 2;
            labelY = (y1 + y2) / 2 - 8;
          }

          const strokeColor = getEdgeToneColor(edge.label, isActive);
          const lowLabel = (edge.label || '').trim().toLowerCase();
          const markerEnd = isActive
            ? 'url(#df-arrow-active)'
            : /^(yes|true|pass|valid|ok|allow)/.test(lowLabel)
            ? 'url(#df-arrow-yes)'
            : /^(no|false|fail|error|reject|deny|retry)/.test(lowLabel)
            ? 'url(#df-arrow-no)'
            : 'url(#df-arrow-default)';

          return (
            <g key={`${edge.from}-${edge.to}-${idx}`}>
              <path
                d={pathD}
                fill="none"
                stroke={strokeColor}
                strokeWidth={isActive ? 2.6 : 1.7}
                strokeLinecap="round"
                className={isActive ? 'df-edge-active' : undefined}
                markerEnd={markerEnd}
                style={{
                  filter: isActive ? 'drop-shadow(0 0 4px var(--accent))' : undefined,
                }}
              />
              {edge.label && (
                <g transform={`translate(${labelX}, ${labelY})`}>
                  <rect
                    x={-Math.max(18, edge.label.length * 4 + 8)}
                    y={-10}
                    width={Math.max(36, edge.label.length * 8 + 16)}
                    height={16}
                    rx={8}
                    fill="var(--bg1)"
                    stroke={strokeColor}
                    strokeWidth={1.1}
                  />
                  <text
                    x={0}
                    y={2}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono, monospace)"
                    fill={
                      isActive
                        ? 'var(--accent)'
                        : strokeColor === 'var(--border)'
                        ? 'var(--t1)'
                        : strokeColor
                    }
                  >
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Render Nodes */}
        {Array.from(positioned.values()).map((pos) => {
          const { node, cx, cy, w, h, shape } = pos;
          const isActive = node.id === activeNodeId;
          const isVisited = visitedSet.has(node.id);
          const isHighlighted =
            highlightedLabel !== null &&
            highlightedLabel !== undefined &&
            highlightedLabel.trim().toLowerCase() === node.label.trim().toLowerCase();

          const tone: VisualTone = isHighlighted
            ? 'data'
            : step?.tones?.[node.id] ||
              (isActive ? step?.tone || 'data' : isVisited ? 'ok' : node.tone || 'idle');

          const strokeColor = getToneColor(tone);
          const bgColor = tone === 'idle' ? 'var(--bg2)' : getToneBg(tone);
          const textColor = tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone);
          const val = step?.values?.[node.id];
          const isTappable = node.tappable !== false;

          const halfW = w / 2;
          const halfH = h / 2;

          return (
            <g
              key={node.id}
              className="df-node-group"
              data-node-shape={shape}
              onClick={isTappable ? () => onShapeTap?.(node.label) : undefined}
              role={isTappable ? 'button' : undefined}
              tabIndex={isTappable ? 0 : undefined}
              onKeyDown={
                isTappable
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onShapeTap?.(node.label);
                      }
                    }
                  : undefined
              }
              aria-label={`${node.label}${val ? `: ${val}` : ''}`}
              style={{
                cursor: isTappable ? 'pointer' : 'default',
                transform: isActive ? 'translateY(-2px)' : undefined,
              }}
            >
              {shape === 'decision' ? (
                <polygon
                  points={`${cx},${cy - halfH} ${cx + halfW},${cy} ${cx},${cy + halfH} ${cx - halfW},${cy}`}
                  fill={bgColor}
                  stroke={isHighlighted ? 'var(--accent)' : strokeColor}
                  strokeWidth={isActive || isHighlighted ? 2.4 : 1.5}
                />
              ) : shape === 'connector' ? (
                <circle
                  cx={cx}
                  cy={cy}
                  r={halfW}
                  fill={bgColor}
                  stroke={isHighlighted ? 'var(--accent)' : strokeColor}
                  strokeWidth={isActive || isHighlighted ? 2.4 : 1.5}
                />
              ) : (
                <rect
                  x={cx - halfW}
                  y={cy - halfH}
                  width={w}
                  height={h}
                  rx={shape === 'start' || shape === 'end' ? 22 : 9}
                  fill={bgColor}
                  stroke={isHighlighted ? 'var(--accent)' : strokeColor}
                  strokeWidth={isActive || isHighlighted ? 2.4 : 1.5}
                />
              )}

              <text
                x={cx}
                y={val ? cy - 2 : cy + 4}
                textAnchor="middle"
                fontSize={shape === 'decision' ? '10.5' : '11.5'}
                fontWeight={isActive ? '700' : '600'}
                fontFamily="var(--font-mono, monospace)"
                fill={textColor}
              >
                {node.label.length > 16 ? `${node.label.slice(0, 15)}…` : node.label}
              </text>

              {val && (
                <g transform={`translate(${cx}, ${cy + (shape === 'decision' ? 14 : 12)})`}>
                  <rect
                    x={-Math.min(50, Math.max(22, val.length * 3.8 + 8))}
                    y={-8}
                    width={Math.min(100, Math.max(44, val.length * 7.6 + 16))}
                    height={14}
                    rx={5}
                    fill="var(--bg1)"
                    stroke={strokeColor}
                    strokeWidth={0.9}
                  />
                  <text
                    x={0}
                    y={2}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="var(--font-mono, monospace)"
                    fill="var(--t1)"
                  >
                    {val.length > 14 ? `${val.slice(0, 13)}…` : val}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
