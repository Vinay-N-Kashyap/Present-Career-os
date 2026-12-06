import React from 'react';
import type {
  ArchitectureGroup,
  ArchitectureNode,
  ArchitectureEdge,
  ArchitectureMapStep,
  VisualTone,
} from '@/lib/types/lessonVisual';
import {
  getToneColor,
  getToneBg,
  getToneTextColor,
  RenderWithFaintSpaces,
} from './visualTokens';

export interface ArchitectureMapTemplateProps {
  groups: ArchitectureGroup[];
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  step: ArchitectureMapStep;
  highlightedLabel?: string | null;
  onShapeTap?: (label: string) => void;
  showSpaces?: boolean;
}

interface BoxLayout {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function ArchitectureMapTemplate({
  groups = [],
  nodes = [],
  edges = [],
  step,
  highlightedLabel,
  onShapeTap,
  showSpaces,
}: ArchitectureMapTemplateProps): React.ReactElement {
  const safeNodes = (nodes || []).slice(0, 6);
  const explicitGroups = (groups || []).slice(0, 6);

  // Ensure ungrouped nodes have an implicit group container
  const groupIds = new Set(explicitGroups.map((g) => g.id));
  const ungrouped = safeNodes.filter((n) => !n.groupId || !groupIds.has(n.groupId));
  const effectiveGroups: ArchitectureGroup[] = [
    ...explicitGroups,
    ...(ungrouped.length > 0 ? [{ id: '__ungrouped__', label: 'Runtime' }] : []),
  ];

  const colCount = Math.max(1, effectiveGroups.length);
  const width = Math.max(540, colCount * 175 + 24);
  const maxNodesPerGroup = Math.max(
    1,
    ...effectiveGroups.map((g) =>
      safeNodes.filter((n) => (n.groupId && groupIds.has(n.groupId) ? n.groupId === g.id : g.id === '__ungrouped__')).length
    )
  );
  const height = Math.max(220, 64 + maxNodesPerGroup * 82 + 28);

  const groupRects = new Map<string, BoxLayout>();
  const nodeRects = new Map<string, BoxLayout>();

  const gap = 22;
  const sidePad = 14;
  const gWidth = (width - sidePad * 2 - gap * (colCount - 1)) / colCount;
  const gTop = 26;
  const gHeight = height - gTop - 16;

  effectiveGroups.forEach((grp, gIdx) => {
    const gx = sidePad + gIdx * (gWidth + gap);
    groupRects.set(grp.id, { x: gx, y: gTop, w: gWidth, h: gHeight });

    const members = safeNodes.filter((n) =>
      n.groupId && groupIds.has(n.groupId) ? n.groupId === grp.id : grp.id === '__ungrouped__'
    );
    const cardW = Math.max(96, gWidth - 20);
    const cardH = 62;
    const availH = gHeight - 40;
    const slotH = availH / Math.max(1, members.length);

    members.forEach((node, nIdx) => {
      const nx = gx + (gWidth - cardW) / 2;
      const ny = gTop + 32 + nIdx * slotH + Math.max(0, (slotH - cardH) / 2);
      nodeRects.set(node.id, { x: nx, y: ny, w: cardW, h: cardH });
    });
  });

  const activeEdgePairs: [string, string][] = [
    ...(step?.activeEdge ? [step.activeEdge] : []),
    ...(Array.isArray(step?.activeEdges) ? step.activeEdges : []),
  ];

  const isActiveEdge = (from: string, to: string): boolean =>
    activeEdgePairs.some(([f, t]) => f === from && t === to);

  return (
    <div
      className="visual-arch-map-container"
      data-testid="architecture-map-template-root"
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
        .visual-arch-map-container * {
          box-sizing: border-box;
        }
        @keyframes archDashFlow {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .arch-edge-active {
          stroke-dasharray: 6 4;
          animation: archDashFlow 0.85s linear infinite;
        }
        .arch-card {
          transition: transform 240ms ease, opacity 240ms ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .arch-edge-active {
            animation: none !important;
          }
          .arch-card {
            transition: none !important;
          }
          .arch-packet-motion {
            display: none;
          }
        }
      `}</style>

      {step?.packetLabel && (
        <div
          data-testid="architecture-map-packet-pill"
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
          <span aria-hidden="true">⇄</span>
          <RenderWithFaintSpaces text={step.packetLabel} showSpaces={showSpaces} />
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{
          width: '100%',
          maxHeight: '260px',
          overflow: 'visible',
          display: 'block',
        }}
        aria-label="system architecture map"
      >
        <defs>
          <marker
            id="arch-arrow-default"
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
            id="arch-arrow-active"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Boundary Group Containers */}
        {effectiveGroups.map((grp) => {
          const box = groupRects.get(grp.id);
          if (!box) return null;
          const isActiveGroup = step?.activeGroupId === grp.id;
          const isHighlighted =
            highlightedLabel !== null &&
            highlightedLabel !== undefined &&
            highlightedLabel.trim().toLowerCase() === grp.label.trim().toLowerCase();
          const gTone: VisualTone = isHighlighted
            ? 'data'
            : isActiveGroup
            ? step?.tone || 'data'
            : grp.tone || 'idle';
          const borderCol = gTone === 'idle' ? 'var(--border)' : getToneColor(gTone);
          const isTappable = grp.tappable === true;

          return (
            <g
              key={grp.id}
              data-testid={`arch-group-${grp.id}`}
              onClick={isTappable ? () => onShapeTap?.(grp.label) : undefined}
              role={isTappable ? 'button' : undefined}
              tabIndex={isTappable ? 0 : undefined}
              onKeyDown={
                isTappable
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onShapeTap?.(grp.label);
                      }
                    }
                  : undefined
              }
              style={{ cursor: isTappable ? 'pointer' : 'default' }}
            >
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                rx={12}
                fill={isActiveGroup ? getToneBg(gTone) : 'color-mix(in srgb, var(--bg2) 60%, transparent)'}
                stroke={borderCol}
                strokeWidth={isActiveGroup ? 2 : 1.3}
                strokeDasharray={isActiveGroup ? undefined : '5 4'}
              />
              <rect
                x={box.x + 10}
                y={box.y - 10}
                width={Math.min(box.w - 20, Math.max(58, grp.label.length * 7 + 16))}
                height={20}
                rx={6}
                fill="var(--bg1)"
                stroke={borderCol}
                strokeWidth={1.1}
              />
              <text
                x={box.x + 18}
                y={box.y + 4}
                fontSize="10"
                fontWeight="800"
                fontFamily="var(--font-mono, monospace)"
                fill={gTone === 'idle' ? 'var(--text-muted)' : getToneTextColor(gTone)}
              >
                {grp.label.toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* Orthogonal / Dashed Connections & Traveling Packets */}
        {edges.map((edge, idx) => {
          const fromBox = nodeRects.get(edge.from);
          const toBox = nodeRects.get(edge.to);
          if (!fromBox || !toBox) return null;

          const active = isActiveEdge(edge.from, edge.to);
          const fromCx = fromBox.x + fromBox.w / 2;
          const fromCy = fromBox.y + fromBox.h / 2;
          const toCx = toBox.x + toBox.w / 2;
          const toCy = toBox.y + toBox.h / 2;

          let pathD = '';
          let midX = (fromCx + toCx) / 2;
          let midY = (fromCy + toCy) / 2;

          if (Math.abs(fromCx - toCx) < 12) {
            // Same column vertical route via right margin
            const sx = fromBox.x + fromBox.w;
            const tx = toBox.x + toBox.w;
            const elbowX = Math.max(sx, tx) + 14;
            pathD = `M ${sx} ${fromCy} L ${elbowX} ${fromCy} L ${elbowX} ${toCy} L ${tx + 3} ${toCy}`;
            midX = elbowX;
            midY = (fromCy + toCy) / 2;
          } else if (fromCx < toCx) {
            const sx = fromBox.x + fromBox.w;
            const tx = toBox.x - 3;
            const mx = (sx + tx) / 2;
            pathD = `M ${sx} ${fromCy} L ${mx} ${fromCy} L ${mx} ${toCy} L ${tx} ${toCy}`;
            midX = mx;
            midY = (fromCy + toCy) / 2;
          } else {
            const sx = fromBox.x;
            const tx = toBox.x + toBox.w + 3;
            const mx = (sx + tx) / 2;
            pathD = `M ${sx} ${fromCy} L ${mx} ${fromCy} L ${mx} ${toCy} L ${tx} ${toCy}`;
            midX = mx;
            midY = (fromCy + toCy) / 2;
          }

          return (
            <g key={`${edge.from}-${edge.to}-${idx}`}>
              <path
                d={pathD}
                fill="none"
                stroke={active ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={active ? 2.4 : 1.5}
                strokeDasharray={!active && edge.dashed ? '4 4' : undefined}
                className={active ? 'arch-edge-active' : undefined}
                markerEnd={active ? 'url(#arch-arrow-active)' : 'url(#arch-arrow-default)'}
                style={{
                  filter: active ? 'drop-shadow(0 0 4px var(--accent))' : undefined,
                }}
              />
              {active && (
                <circle r="4" fill="var(--accent)" className="arch-packet-motion">
                  <animateMotion dur="1.4s" repeatCount="indefinite" path={pathD} />
                </circle>
              )}
              {edge.label && (
                <g transform={`translate(${midX}, ${midY - 9})`}>
                  <rect
                    x={-Math.max(18, edge.label.length * 3.6 + 8)}
                    y={-8}
                    width={Math.max(36, edge.label.length * 7.2 + 16)}
                    height={15}
                    rx={5}
                    fill="var(--bg1)"
                    stroke={active ? 'var(--accent)' : 'var(--border)'}
                    strokeWidth={1}
                  />
                  <text
                    x={0}
                    y={2.5}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono, monospace)"
                    fill={active ? 'var(--accent)' : 'var(--text-muted)'}
                  >
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Node Cards */}
        {safeNodes.map((node) => {
          const box = nodeRects.get(node.id);
          if (!box) return null;

          const isActive = step?.activeNodeId === node.id;
          const isHighlighted =
            highlightedLabel !== null &&
            highlightedLabel !== undefined &&
            highlightedLabel.trim().toLowerCase() === node.label.trim().toLowerCase();

          const tone: VisualTone = isHighlighted
            ? 'data'
            : step?.tones?.[node.id] ||
              (isActive ? step?.tone || 'data' : node.tone || 'idle');

          const strokeColor = getToneColor(tone);
          const bgColor = tone === 'idle' ? 'var(--bg1)' : getToneBg(tone);
          const textColor = tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone);
          const badge = step?.badges?.[node.id] ?? node.badge;
          const val = step?.values?.[node.id];
          const isTappable = node.tappable !== false;

          return (
            <g
              key={node.id}
              className="arch-card"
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
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                rx={9}
                fill={bgColor}
                stroke={isHighlighted ? 'var(--accent)' : strokeColor}
                strokeWidth={isActive || isHighlighted ? 2.2 : 1.3}
              />

              {/* Status dot */}
              <circle
                cx={box.x + 12}
                cy={box.y + 16}
                r={3.5}
                fill={tone === 'idle' ? 'var(--text-muted)' : strokeColor}
              />

              {/* Node Label */}
              <text
                x={box.x + 21}
                y={box.y + 19}
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono, monospace)"
                fill={textColor}
              >
                {node.label.length > 15 ? `${node.label.slice(0, 14)}…` : node.label}
              </text>

              {/* Subtitle */}
              {node.subtitle && (
                <text
                  x={box.x + 10}
                  y={box.y + 34}
                  fontSize="9"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-sans, system-ui)"
                >
                  {node.subtitle.length > 20 ? `${node.subtitle.slice(0, 19)}…` : node.subtitle}
                </text>
              )}

              {/* Live value or badge pill */}
              {(val || badge) && (
                <g transform={`translate(${box.x + 10}, ${box.y + 42})`}>
                  <rect
                    x={0}
                    y={0}
                    width={box.w - 20}
                    height={14}
                    rx={4}
                    fill="var(--bg2)"
                    stroke={strokeColor}
                    strokeWidth={0.8}
                  />
                  <text
                    x={(box.w - 20) / 2}
                    y={10}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono, monospace)"
                    fill={tone === 'idle' ? 'var(--t1)' : textColor}
                  >
                    {String(val || badge).slice(0, 18)}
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
