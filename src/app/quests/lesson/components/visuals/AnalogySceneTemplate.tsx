import React from 'react';
import type {
  AnalogySceneType,
  AnalogySceneItem,
  AnalogySceneStep,
  VisualTone,
} from '@/lib/types/lessonVisual';
import {
  getToneColor,
  getToneBg,
  getToneTextColor,
  RenderWithFaintSpaces,
} from './visualTokens';

export interface AnalogySceneTemplateProps {
  sceneType: AnalogySceneType;
  nodes?: AnalogySceneItem[];
  actors?: AnalogySceneItem[];
  slots?: AnalogySceneItem[];
  edges?: [string, string][];
  step: AnalogySceneStep;
  highlightedLabel?: string | null;
  onShapeTap?: (label: string) => void;
  showSpaces?: boolean;
}

function normalizeItems(
  nodes?: AnalogySceneItem[],
  actors?: AnalogySceneItem[],
  slots?: AnalogySceneItem[]
): AnalogySceneItem[] {
  const merged = [...(nodes || []), ...(actors || []), ...(slots || [])];
  return merged.slice(0, 6).map((item: any, idx: number) =>
    typeof item === 'string'
      ? { id: `item-${idx}`, label: item }
      : {
          id: String(item.id || `item-${idx}`),
          label: String(item.label || item.name || item.id || `Item ${idx + 1}`),
          role: item.role,
          parentId: item.parentId,
          value: item.value,
          tone: item.tone,
          tappable: item.tappable,
        }
  );
}

export function AnalogySceneTemplate({
  sceneType = 'family-tree',
  nodes,
  actors,
  slots,
  edges = [],
  step,
  highlightedLabel,
  onShapeTap,
  showSpaces,
}: AnalogySceneTemplateProps): React.ReactElement {
  const items = normalizeItems(nodes, actors, slots);
  const activeId = step?.activeId;
  const activeSet = new Set([...(step?.activeIds || []), ...(activeId ? [activeId] : [])]);
  const callout = step?.callout;
  const statusBadge = step?.statusBadge;

  const getItemTone = (item: AnalogySceneItem): VisualTone => {
    const isHighlighted =
      highlightedLabel !== null &&
      highlightedLabel !== undefined &&
      highlightedLabel.trim().toLowerCase() === item.label.trim().toLowerCase();
    if (isHighlighted) return 'data';
    if (step?.tones?.[item.id]) return step.tones[item.id];
    if (activeSet.has(item.id)) return step?.tone || 'data';
    return item.tone || 'idle';
  };

  const getInteractiveProps = (item: AnalogySceneItem, val?: string) => {
    const isTappable = item.tappable !== false;
    return {
      onClick: isTappable ? () => onShapeTap?.(item.label) : undefined,
      role: isTappable ? ('button' as const) : undefined,
      tabIndex: isTappable ? 0 : undefined,
      onKeyDown: isTappable
        ? (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onShapeTap?.(item.label);
            }
          }
        : undefined,
      'aria-label': `${item.label}${val ? `: ${val}` : ''}`,
      style: { cursor: isTappable ? 'pointer' : 'default' },
    };
  };

  const renderCalloutBubble = (x: number, y: number, text?: string, tone: VisualTone = 'data') => {
    if (!text) return null;
    const clampedX = Math.max(95, Math.min(465, x));
    const clampedY = Math.max(26, y);
    const w = Math.min(230, Math.max(90, text.length * 6.5 + 24));
    return (
      <g className="analogy-callout-bubble" transform={`translate(${clampedX}, ${clampedY})`}>
        <rect
          x={-w / 2}
          y={-18}
          width={w}
          height={24}
          rx={12}
          fill="var(--bg1)"
          stroke={getToneColor(tone)}
          strokeWidth={1.5}
        />
        <polygon
          points="-5,6 5,6 0,13"
          fill="var(--bg1)"
          stroke={getToneColor(tone)}
          strokeWidth={1.2}
        />
        <text
          x={0}
          y={-2}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono, monospace)"
          fill={getToneTextColor(tone)}
        >
          {text.length > 32 ? `${text.slice(0, 31)}…` : text}
        </text>
      </g>
    );
  };

  const renderSceneSvg = () => {
    // 1. FAMILY-TREE ENGINE (Parent -> Child inheritance / DOM & Component Tree)
    if (sceneType === 'family-tree') {
      const rootItems = items.filter((it) => !it.parentId);
      const roots = rootItems.length > 0 ? rootItems : items.slice(0, 1);
      const children = items.filter((it) => !roots.includes(it));
      const posMap = new Map<string, { x: number; y: number }>();
      roots.forEach((r, i) => {
        posMap.set(r.id, { x: 560 * ((i + 1) / (roots.length + 1)), y: 68 });
      });
      children.forEach((c, i) => {
        posMap.set(c.id, { x: 560 * ((i + 1) / (children.length + 1)), y: 174 });
      });

      const derivedEdges: [string, string][] = [
        ...edges,
        ...items
          .filter((it) => it.parentId && posMap.has(it.parentId))
          .map((it) => [it.parentId!, it.id] as [string, string]),
      ];
      if (derivedEdges.length === 0 && roots[0] && children.length > 0) {
        children.forEach((c) => derivedEdges.push([roots[0].id, c.id]));
      }

      const targetPos = posMap.get(step?.calloutTargetId || activeId || items[0]?.id);

      return (
        <>
          {/* Stylized tree canopy & trunk backdrop */}
          <ellipse cx="280" cy="115" rx="235" ry="96" fill="color-mix(in srgb, var(--success) 7%, transparent)" />
          <path d="M 272 225 L 272 125 M 288 225 L 288 125" stroke="color-mix(in srgb, var(--amber, #d97706) 35%, var(--border))" strokeWidth="8" strokeLinecap="round" />

          {/* Branches */}
          {derivedEdges.map(([fromId, toId], idx) => {
            const p1 = posMap.get(fromId);
            const p2 = posMap.get(toId);
            if (!p1 || !p2) return null;
            const isLit = Boolean(step?.activePath && step.activePath[0] === fromId && step.activePath[1] === toId);
            return (
              <path
                key={idx}
                d={`M ${p1.x} ${p1.y + 22} C ${p1.x} ${p1.y + 62}, ${p2.x} ${p2.y - 62}, ${p2.x} ${p2.y - 24}`}
                fill="none"
                stroke={isLit ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={isLit ? 2.6 : 1.8}
                className={isLit ? 'analogy-flow-edge' : undefined}
              />
            );
          })}

          {items.map((item) => {
            const p = posMap.get(item.id) || { x: 280, y: 120 };
            const tone = getItemTone(item);
            const val = step?.values?.[item.id] ?? item.value;
            const isActive = activeSet.has(item.id);
            return (
              <g key={item.id} {...getInteractiveProps(item, val)}>
                <rect
                  x={p.x - 58}
                  y={p.y - 24}
                  width={116}
                  height={48}
                  rx={12}
                  fill={tone === 'idle' ? 'var(--bg2)' : getToneBg(tone)}
                  stroke={getToneColor(tone)}
                  strokeWidth={isActive ? 2.4 : 1.4}
                />
                <circle cx={p.x - 38} cy={p.y - 4} r={10} fill="var(--bg1)" stroke={getToneColor(tone)} strokeWidth={1.2} />
                <text x={p.x - 38} y={p.y} textAnchor="middle" fontSize="10" aria-hidden="true">
                  {item.parentId ? '🌿' : '🌳'}
                </text>
                <text x={p.x + 12} y={p.y - 3} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono, monospace)" fill={tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone)}>
                  {item.label.slice(0, 12)}
                </text>
                <text x={p.x + 12} y={p.y + 13} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono, monospace)" fill="var(--text-muted)">
                  {val ? String(val).slice(0, 14) : item.role || (item.parentId ? 'Child' : 'Root')}
                </text>
              </g>
            );
          })}
          {callout && renderCalloutBubble(targetPos?.x ?? 280, (targetPos?.y ?? 68) - 34, callout, step?.tone)}
        </>
      );
    }

    // 2. KITCHEN-QUEUE ENGINE (Order Tickets & Event Loop Pass)
    if (sceneType === 'kitchen-queue') {
      const targetIdx = Math.max(0, items.findIndex((it) => it.id === (step?.calloutTargetId || activeId)));
      const targetX = items.length > 0 ? 70 + targetIdx * (420 / Math.max(1, items.length)) + 30 : 280;
      return (
        <>
          {/* Stainless ticket rail */}
          <rect x="28" y="42" width="504" height="12" rx="6" fill="var(--bg2)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="40" y="34" fontSize="9.5" fontWeight="800" fill="var(--text-muted)" fontFamily="var(--font-mono, monospace)">
            ORDER TICKET RAIL
          </text>
          {/* Serving counter */}
          <rect x="28" y="198" width="504" height="22" rx="6" fill="color-mix(in srgb, var(--accent) 10%, var(--bg2))" stroke="var(--border)" strokeWidth="1.3" />
          <text x="280" y="213" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono, monospace)" fill="var(--text-muted)">
            SERVING PASS COUNTER
          </text>

          {items.map((item, idx) => {
            const x = 52 + idx * (456 / Math.max(1, items.length));
            const w = Math.min(92, 430 / Math.max(1, items.length));
            const tone = getItemTone(item);
            const val = step?.values?.[item.id] ?? item.value;
            const isActive = activeSet.has(item.id);
            return (
              <g key={item.id} {...getInteractiveProps(item, val)}>
                <circle cx={x + w / 2} cy={48} r={4} fill={getToneColor(tone)} />
                <rect
                  x={x}
                  y={58}
                  width={w}
                  height={98}
                  rx={8}
                  fill={tone === 'idle' ? 'var(--bg1)' : getToneBg(tone)}
                  stroke={getToneColor(tone)}
                  strokeWidth={isActive ? 2.4 : 1.4}
                />
                <text x={x + w / 2} y={78} textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="var(--font-mono, monospace)" fill={tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone)}>
                  #{idx + 1} {item.label.slice(0, 10)}
                </text>
                <line x1={x + 10} y1={88} x2={x + w - 10} y2={88} stroke="var(--border)" strokeDasharray="3 2" />
                <text x={x + w / 2} y={112} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono, monospace)" fill="var(--t1)">
                  {val ? String(val).slice(0, 12) : item.role || 'Pending'}
                </text>
                {isActive && (
                  <text x={x + w / 2} y={142} textAnchor="middle" fontSize="9" fontWeight="800" fill={getToneTextColor(tone)}>
                    ACTIVE
                  </text>
                )}
              </g>
            );
          })}
          {callout && renderCalloutBubble(targetX, 178, callout, step?.tone)}
        </>
      );
    }

    // 3. SECURITY-GATE ENGINE (Token / Auth / Middleware Checkpoint)
    if (sceneType === 'security-gate') {
      const gateRaised = step?.tone === 'ok' || /allow|pass|grant|valid/i.test(statusBadge || '');
      const gateBlocked = step?.tone === 'error' || /block|deny|reject|401|403/i.test(statusBadge || '');
      return (
        <>
          {/* Ground lane */}
          <rect x="24" y="178" width="512" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" />
          {/* Guard Booth */}
          <rect x="245" y="64" width="70" height="114" rx="8" fill="var(--bg1)" stroke={gateBlocked ? 'var(--coral)' : gateRaised ? 'var(--success)' : 'var(--accent)'} strokeWidth="2" />
          <text x="280" y="84" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono, monospace)" fill="var(--t1)">
            GATE
          </text>
          {/* Status Light */}
          <circle cx="280" cy="102" r="8" fill={gateBlocked ? 'var(--coral)' : gateRaised ? 'var(--success)' : 'var(--amber, #f59e0b)'} />
          {/* Barrier Arm */}
          <line
            x1="315"
            y1="142"
            x2={gateRaised ? 360 : 415}
            y2={gateRaised ? 84 : 142}
            stroke={gateBlocked ? 'var(--coral)' : gateRaised ? 'var(--success)' : 'var(--accent)'}
            strokeWidth="6"
            strokeLinecap="round"
          />

          {items.map((item, idx) => {
            const leftSide = idx < Math.ceil(items.length / 2);
            const x = leftSide ? 45 + idx * 96 : 345 + (idx - Math.ceil(items.length / 2)) * 96;
            const y = 114;
            const tone = getItemTone(item);
            const val = step?.values?.[item.id] ?? item.value;
            const isActive = activeSet.has(item.id);
            return (
              <g key={item.id} {...getInteractiveProps(item, val)}>
                <rect
                  x={x}
                  y={y}
                  width={84}
                  height={56}
                  rx={10}
                  fill={tone === 'idle' ? 'var(--bg2)' : getToneBg(tone)}
                  stroke={getToneColor(tone)}
                  strokeWidth={isActive ? 2.4 : 1.4}
                />
                <text x={x + 42} y={y + 22} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono, monospace)" fill={tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone)}>
                  {item.label.slice(0, 11)}
                </text>
                <text x={x + 42} y={y + 40} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono, monospace)" fill="var(--text-muted)">
                  {val ? String(val).slice(0, 12) : item.role || 'Pass'}
                </text>
              </g>
            );
          })}
          {callout && renderCalloutBubble(280, 44, callout, step?.tone)}
        </>
      );
    }

    // 4. CONVEYOR-BELT ENGINE (.map / .filter / .reduce Pipeline)
    if (sceneType === 'conveyor-belt') {
      return (
        <>
          {/* Belt Track */}
          <rect x="26" y="142" width="508" height="28" rx="14" fill="var(--bg2)" stroke="var(--border)" strokeWidth="2" />
          <line x1="40" y1="156" x2="520" y2="156" stroke="var(--accent)" strokeWidth="2" strokeDasharray="10 8" className="analogy-flow-edge" />
          {[56, 168, 280, 392, 504].map((rx) => (
            <circle key={rx} cx={rx} cy="156" r="7" fill="var(--bg1)" stroke="var(--border)" strokeWidth="1.5" />
          ))}

          {items.map((item, idx) => {
            const slotW = 480 / Math.max(1, items.length);
            const cx = 40 + idx * slotW + slotW / 2;
            const tone = getItemTone(item);
            const val = step?.values?.[item.id] ?? item.value;
            const isActive = activeSet.has(item.id);
            return (
              <g key={item.id} {...getInteractiveProps(item, val)}>
                <rect
                  x={cx - 44}
                  y={74}
                  width={88}
                  height={62}
                  rx={8}
                  fill={tone === 'idle' ? 'var(--bg1)' : getToneBg(tone)}
                  stroke={getToneColor(tone)}
                  strokeWidth={isActive ? 2.4 : 1.4}
                />
                <text x={cx} y={96} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono, monospace)" fill={tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone)}>
                  {item.label.slice(0, 11)}
                </text>
                <text x={cx} y={118} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono, monospace)" fill="var(--t1)">
                  {val ? String(val).slice(0, 12) : item.role || 'Stage'}
                </text>
              </g>
            );
          })}
          {callout && renderCalloutBubble(280, 44, callout, step?.tone)}
        </>
      );
    }

    // 5. LOCKER-ROOM ENGINE (Hooks Fiber Array / useState Slots / Memo Cache)
    if (sceneType === 'locker-room') {
      const targetIdx = Math.max(0, items.findIndex((it) => it.id === (step?.calloutTargetId || activeId)));
      const slotW = Math.min(92, 480 / Math.max(1, items.length));
      const startX = (560 - items.length * (slotW + 10) + 10) / 2;
      const targetX = startX + targetIdx * (slotW + 10) + slotW / 2;
      return (
        <>
          <rect x="26" y="48" width="508" height="162" rx="10" fill="color-mix(in srgb, var(--bg2) 55%, transparent)" stroke="var(--border)" />
          {items.map((item, idx) => {
            const lx = startX + idx * (slotW + 10);
            const tone = getItemTone(item);
            const val = step?.values?.[item.id] ?? item.value;
            const isActive = activeSet.has(item.id);
            return (
              <g key={item.id} {...getInteractiveProps(item, val)}>
                <rect
                  x={lx}
                  y={64}
                  width={slotW}
                  height={130}
                  rx={7}
                  fill={isActive ? getToneBg(tone) : 'var(--bg2)'}
                  stroke={getToneColor(tone)}
                  strokeWidth={isActive ? 2.4 : 1.4}
                />
                {/* Locker index badge */}
                <rect x={lx + 8} y={72} width={slotW - 16} height={18} rx={4} fill="var(--bg1)" stroke="var(--border)" />
                <text x={lx + slotW / 2} y={84} textAnchor="middle" fontSize="9" fontWeight="800" fontFamily="var(--font-mono, monospace)" fill="var(--text-muted)">
                  [{idx}] {item.label.slice(0, 7)}
                </text>
                {/* Locker vents */}
                <line x1={lx + 14} y1={104} x2={lx + slotW - 14} y2={104} stroke="var(--border)" strokeWidth="2" />
                <line x1={lx + 14} y1={112} x2={lx + slotW - 14} y2={112} stroke="var(--border)" strokeWidth="2" />
                {/* Stored state value inside cubby */}
                <rect x={lx + 8} y={132} width={slotW - 16} height={48} rx={5} fill="var(--bg1)" stroke={getToneColor(tone)} strokeWidth="1" />
                <text x={lx + slotW / 2} y={158} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono, monospace)" fill={tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone)}>
                  {val ? String(val).slice(0, 10) : '(empty)'}
                </text>
              </g>
            );
          })}
          {callout && renderCalloutBubble(targetX, 34, callout, step?.tone)}
        </>
      );
    }

    // 6. TRAFFIC-ROUTER ENGINE (URL Routing / Conditional Rendering / Load Balancing)
    const entryItem = items[0];
    const branchItems = items.slice(1);
    const routerX = 110;
    const routerY = 125;
    return (
      <>
        {/* Highway Gantry */}
        {branchItems.map((b, idx) => {
          const by =
            branchItems.length === 1
              ? 125
              : 54 + (idx * 142) / Math.max(1, branchItems.length - 1);
          const tone = getItemTone(b);
          const isLit = activeSet.has(b.id) || Boolean(step?.activePath && step.activePath[1] === b.id);
          const val = step?.values?.[b.id] ?? b.value;
          return (
            <g key={b.id}>
              <path
                d={`M ${routerX + 54} ${routerY} C ${230} ${routerY}, ${260} ${by}, ${355} ${by}`}
                fill="none"
                stroke={isLit ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={isLit ? 3 : 2}
                className={isLit ? 'analogy-flow-edge' : undefined}
              />
              <g {...getInteractiveProps(b, val)}>
                <rect
                  x={358}
                  y={by - 22}
                  width={165}
                  height={44}
                  rx={9}
                  fill={tone === 'idle' ? 'var(--bg2)' : getToneBg(tone)}
                  stroke={getToneColor(tone)}
                  strokeWidth={isLit ? 2.4 : 1.4}
                />
                <circle cx={374} cy={by} r={5} fill={isLit ? 'var(--success)' : 'var(--border)'} />
                <text x={388} y={by - 2} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono, monospace)" fill={tone === 'idle' ? 'var(--t1)' : getToneTextColor(tone)}>
                  {b.label.slice(0, 16)}
                </text>
                <text x={388} y={by + 13} fontSize="9" fontFamily="var(--font-mono, monospace)" fill="var(--text-muted)">
                  {val ? String(val).slice(0, 18) : b.role || 'Route Target'}
                </text>
              </g>
            </g>
          );
        })}

        {entryItem && (
          <g {...getInteractiveProps(entryItem, step?.values?.[entryItem.id] ?? entryItem.value)}>
            <rect
              x={routerX - 54}
              y={routerY - 28}
              width={108}
              height={56}
              rx={12}
              fill={getToneBg(getItemTone(entryItem))}
              stroke={getToneColor(getItemTone(entryItem))}
              strokeWidth={2}
            />
            <text x={routerX} y={routerY - 4} textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="var(--font-mono, monospace)" fill={getToneTextColor(getItemTone(entryItem))}>
              {entryItem.label.slice(0, 12)}
            </text>
            <text x={routerX} y={routerY + 13} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono, monospace)" fill="var(--text-muted)">
              {String(step?.values?.[entryItem.id] ?? entryItem.value ?? 'Router').slice(0, 14)}
            </text>
          </g>
        )}
        {callout && renderCalloutBubble(240, 34, callout, step?.tone)}
      </>
    );
  };

  return (
    <div
      className="visual-analogy-scene-container"
      data-testid="analogy-scene-template-root"
      data-scene-type={sceneType}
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
        .visual-analogy-scene-container * {
          box-sizing: border-box;
        }
        @keyframes analogyDashFlow {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .analogy-flow-edge {
          stroke-dasharray: 6 4;
          animation: analogyDashFlow 0.9s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .analogy-flow-edge {
            animation: none !important;
          }
        }
      `}</style>

      {statusBadge && (
        <div
          data-testid="analogy-scene-status-badge"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '2px 10px',
            borderRadius: '999px',
            fontSize: '11px',
            fontWeight: 700,
            fontFamily: 'var(--font-mono, monospace)',
            background: getToneBg(step?.tone || 'data'),
            color: getToneTextColor(step?.tone || 'data'),
            border: `1px solid ${getToneColor(step?.tone || 'data')}`,
          }}
        >
          <RenderWithFaintSpaces text={statusBadge} showSpaces={showSpaces} />
        </div>
      )}

      <svg
        viewBox="0 0 560 235"
        style={{
          width: '100%',
          maxHeight: '245px',
          overflow: 'visible',
          display: 'block',
        }}
        aria-label={`analogy scene: ${sceneType}`}
      >
        {renderSceneSvg()}
      </svg>
    </div>
  );
}
