import React from 'react';

export interface InlineFormattedTextProps {
  text: string;
  className?: string;
}

const INLINE_TOKEN_RE = /(`[^`]+`|\*\*(?:[^*]|\*(?!\*))+\*\*)/g;

export const INLINE_CODE_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-mono, monospace)',
  fontSize: '0.9em',
  padding: '1px 5px',
  borderRadius: '4px',
  background: 'color-mix(in srgb, var(--accent) 12%, var(--bg2))',
  border: '1px solid color-mix(in srgb, var(--border) 80%, transparent)',
  color: 'var(--t1)',
};

export type InlineLeafSegment =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string };

export type InlineSegment =
  | InlineLeafSegment
  | { type: 'bold'; children: InlineLeafSegment[] };

function parseCodeAndText(inner: string): InlineLeafSegment[] {
  const parts = inner.split(/(`[^`]+`)/g);
  const out: InlineLeafSegment[] = [];
  for (const segment of parts) {
    if (!segment) continue;
    if (segment.startsWith('`') && segment.endsWith('`') && segment.length >= 2) {
      out.push({ type: 'code', value: segment.slice(1, -1) });
    } else {
      out.push({ type: 'text', value: segment });
    }
  }
  return out;
}

/**
 * Parses **bold** and `code` spans into structured segments so callers can tokenize inner text
 * without splitting across markdown delimiters.
 */
export function parseInlineMarkdownSegments(text: string): InlineSegment[] {
  if (!text) return [];
  const parts = text.split(INLINE_TOKEN_RE);
  const segments: InlineSegment[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      segments.push({ type: 'code', value: part.slice(1, -1) });
    } else if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      segments.push({ type: 'bold', children: parseCodeAndText(part.slice(2, -2)) });
    } else {
      segments.push({ type: 'text', value: part });
    }
  }
  return segments;
}

function renderInnerCodeAndText(inner: string, keyPrefix: string): React.ReactNode {
  const leafSegments = parseCodeAndText(inner);
  if (leafSegments.length === 1 && leafSegments[0].type === 'text') return leafSegments[0].value;
  return leafSegments.map((seg, idx) =>
    seg.type === 'code' ? (
      <code key={`${keyPrefix}-c-${idx}`} style={INLINE_CODE_STYLE}>
        {seg.value}
      </code>
    ) : (
      <React.Fragment key={`${keyPrefix}-t-${idx}`}>{seg.value}</React.Fragment>
    )
  );
}

/**
 * Pure React inline markdown renderer for **bold** and `code` spans (zero dangerouslySetInnerHTML).
 */
export function InlineFormattedText({
  text,
  className,
}: InlineFormattedTextProps): React.ReactElement {
  if (!text) return <React.Fragment />;
  const segments = parseInlineMarkdownSegments(text);

  const content = segments.map((seg, idx) => {
    if (seg.type === 'code') {
      return (
        <code key={idx} style={INLINE_CODE_STYLE}>
          {seg.value}
        </code>
      );
    }
    if (seg.type === 'bold') {
      return (
        <strong key={idx} style={{ fontWeight: 700 }}>
          {seg.children.map((child, cIdx) =>
            child.type === 'code' ? (
              <code key={`b-${idx}-c-${cIdx}`} style={INLINE_CODE_STYLE}>
                {child.value}
              </code>
            ) : (
              <React.Fragment key={`b-${idx}-t-${cIdx}`}>{child.value}</React.Fragment>
            )
          )}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
  });

  return className ? <span className={className}>{content}</span> : <React.Fragment>{content}</React.Fragment>;
}

/**
 * Strips **bold** and `code` delimiters cleanly for voice TTS narration.
 */
export function stripInlineMarkdown(text: string): string {
  if (!text) return '';
  return text.replace(
    /(`([^`]+)`|\*\*((?:[^*]|\*(?!\*))+)\*\*)/g,
    (_full, _all, codeInner, boldInner) => {
      if (codeInner !== undefined) return codeInner;
      if (boldInner !== undefined) return boldInner.replace(/`([^`]+)`/g, '$1');
      return _full;
    }
  );
}
