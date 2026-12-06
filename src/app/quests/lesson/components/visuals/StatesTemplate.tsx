import React from 'react';
import type { StatesStep, VisualTone } from '@/lib/types/lessonVisual';
import {
  getToneColor,
  getToneBg,
  getToneTextColor,
  RenderWithFaintSpaces,
} from './visualTokens';

interface StatesTemplateProps {
  states: { id: string; label: string; summary?: string }[];
  step: StatesStep;
  highlightedLabel?: string | null;
  onShapeTap?: (label: string) => void;
  showSpaces?: boolean;
}

export function StatesTemplate({
  states,
  step,
  highlightedLabel,
  onShapeTap,
  showSpaces,
}: StatesTemplateProps): React.ReactElement {
  const stateList = states && states.length > 0 ? states : [];
  const currentStateId = step.currentState;
  const transition = step.transition;
  const currentTone: VisualTone = step.tone || 'data';
  const stepSummary = (step as any)?.summary;
  const stepSummaries = (step as any)?.summaries as Record<string, string> | undefined;

  return (
    <div
      className="visual-states-container"
      data-testid="states-template-root"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
        width: '100%',
        maxWidth: '480px',
        margin: '0 auto',
        padding: '16px 8px',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        .visual-states-container * {
          box-sizing: border-box;
        }
        @keyframes statesDashFlow {
          from { stroke-dashoffset: 16; }
          to { stroke-dashoffset: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .visual-state-node,
          .visual-state-transition,
          .visual-state-arrow {
            transition: none !important;
            animation: none !important;
          }
        }
        .visual-state-node {
          transition: transform 280ms ease, background 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
        }
        .visual-state-transition {
          transition: all 280ms ease;
        }
        .visual-state-arrow {
          stroke-dasharray: 4 3;
          animation: statesDashFlow 0.9s linear infinite;
        }
      `}</style>

      {/* Row of State Nodes */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          width: '100%',
        }}
      >
        {stateList.map((st: any, idx: number) => {
          const stId = st?.id || st?.name || st?.label || `state-${idx}`;
          const stLabel = String(st?.label || st?.name || stId);
          const isHighlighted =
            highlightedLabel !== null &&
            highlightedLabel !== undefined &&
            highlightedLabel.trim().toLowerCase() === stLabel.trim().toLowerCase();
          const isCurrent = stId === currentStateId || (step as any)?.values?.activeState === stId;
          const tone: VisualTone = isHighlighted ? 'data' : isCurrent ? currentTone : 'idle';
          const summaryText =
            stepSummaries?.[stId] ?? st?.summary ?? (isCurrent ? stepSummary : undefined);

          return (
            <div
              key={`${stId}-${idx}`}
              className="visual-state-node"
              onClick={onShapeTap ? () => onShapeTap(stLabel) : undefined}
              role={onShapeTap ? 'button' : undefined}
              tabIndex={onShapeTap ? 0 : undefined}
              onKeyDown={
                onShapeTap
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onShapeTap(stLabel);
                      }
                    }
                  : undefined
              }
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 16px',
                borderRadius: '12px',
                border:
                  isCurrent || isHighlighted
                    ? `2px solid ${getToneColor(tone)}`
                    : '1.5px solid var(--border)',
                background: isCurrent || isHighlighted ? getToneBg(tone) : 'var(--bg2)',
                color: isCurrent || isHighlighted ? getToneTextColor(tone) : 'var(--text-muted)',
                fontFamily: 'var(--font-mono, monospace)',
                fontWeight: 700,
                fontSize: '13px',
                minWidth: '96px',
                maxWidth: '175px',
                textAlign: 'center',
                cursor: onShapeTap ? 'pointer' : 'default',
                transform: isCurrent ? 'translateY(-2px)' : 'none',
                boxShadow:
                  isCurrent || isHighlighted
                    ? `0 0 0 3px color-mix(in srgb, ${getToneColor(tone)} 20%, transparent)`
                    : 'none',
              }}
            >
              <span>
                <RenderWithFaintSpaces text={stLabel} showSpaces={showSpaces} />
              </span>
              {summaryText && (
                <span
                  data-testid={`state-summary-${stId}`}
                  style={{
                    fontFamily: 'var(--font-sans, system-ui)',
                    fontSize: '11px',
                    fontWeight: isCurrent ? 500 : 400,
                    lineHeight: 1.35,
                    color: isCurrent ? 'var(--t1)' : 'var(--text-muted)',
                    borderTop: '1px solid color-mix(in srgb, var(--border) 70%, transparent)',
                    paddingTop: '4px',
                    width: '100%',
                  }}
                >
                  <RenderWithFaintSpaces text={summaryText} showSpaces={showSpaces} />
                </span>
              )}
              {isCurrent && (
                <span
                  style={{
                    fontSize: '9.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: getToneTextColor(tone),
                    background: 'color-mix(in srgb, var(--bg1) 80%, transparent)',
                    padding: '1px 6px',
                    borderRadius: '4px',
                    border: `1px solid ${getToneColor(tone)}`,
                  }}
                >
                  CURRENT
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Transition Banner (if transitioning) */}
      {transition && (
        <div
          className="visual-state-transition"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '8px',
            background: 'var(--bg1)',
            border: '1px solid var(--border)',
            fontSize: '12px',
            fontWeight: 600,
            color: 'var(--t1)',
            maxWidth: '100%',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono, monospace)' }}>
            {transition.from}
          </span>
          <svg width="24" height="12" viewBox="0 0 24 12" aria-label="transition arrow">
            <path
              className="visual-state-arrow"
              d="M 1 6 L 21 6"
              fill="none"
              stroke={getToneColor(currentTone)}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 17 2 L 22 6 L 17 10"
              fill="none"
              stroke={getToneColor(currentTone)}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{ fontFamily: 'var(--font-mono, monospace)' }}>
            {transition.to}
          </span>
          {transition.label && (
            <span
              style={{
                color: 'var(--text-muted)',
                fontSize: '11px',
                marginLeft: '4px',
              }}
            >
              ({transition.label})
            </span>
          )}
        </div>
      )}
    </div>
  );
}
