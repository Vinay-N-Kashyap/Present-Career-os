import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { compileTsSync } from '../src/lib/code/ts/compileTs';
import {
  instrumentJsForTrace,
  parseJsTraceFromStdout,
  applyJsTraceToVisual,
  JS_TRACE_MARKER,
  JS_TRACE_CHUNK_MARKER,
  JS_TRACE_MAX_EVENTS,
  JS_TRACE_MAX_BYTES,
} from '../src/lib/visuals/trace/jsTracer';
import type { LessonVisual } from '../src/lib/types/lessonVisual';

function runInstrumentedInVm(code: string, options?: { jsx?: boolean }): {
  rawStdout: string;
  cleanStdout: string;
  trace: ReturnType<typeof parseJsTraceFromStdout>['trace'];
  error?: unknown;
} {
  const compiled = compileTsSync(code, { jsx: options?.jsx });
  assert.equal(compiled.ok, true, compiled.ok ? '' : compiled.message);
  if (!compiled.ok) throw new Error(compiled.message);

  const instrumented = instrumentJsForTrace(compiled.js);
  const logs: string[] = [];
  const sandbox: any = {
    React,
    render: (Component: any, props: Record<string, any> = {}) => {
      if (React.isValidElement(Component)) {
        return renderToStaticMarkup(Component);
      }
      return renderToStaticMarkup(React.createElement(Component, props));
    },
    console: {
      log: (...args: unknown[]) => {
        logs.push(args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' '));
      },
    },
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    JSON,
    Math,
    Error,
  };
  sandbox.globalThis = sandbox;

  let caught: unknown = undefined;
  try {
    vm.runInNewContext(instrumented, sandbox, { timeout: 2000 });
  } catch (err) {
    caught = err;
  }

  const rawStdout = logs.join('\n');
  const parsed = parseJsTraceFromStdout(rawStdout);
  return {
    rawStdout,
    cleanStdout: parsed.cleanStdout,
    trace: parsed.trace,
    error: caught,
  };
}

describe('Safe JS/TS/JSX Live Tracer (jsTracer.ts)', () => {
  it('captures variables, destructuring, member updates, branches (single-eval), and strips trace footer cleanly', () => {
    const code = `
let branchCalls = 0;
function checkLimit(n: number): boolean {
  branchCalls = branchCalls + 1;
  return n > 10;
}
const payload = { count: 12, label: 'Jobs' };
const { count, label } = payload;
if (checkLimit(count)) {
  console.log('Accepted:', label, count);
} else {
  console.log('Rejected:', label);
}
console.log('Calls:', branchCalls);
`;
    const res = runInstrumentedInVm(code);
    assert.equal(res.error, undefined);
    // Single-evaluation check: checkLimit ran exactly ONCE even inside instrumented `if (...)`
    assert.equal(res.cleanStdout, 'Accepted: Jobs 12\nCalls: 1');
    assert.ok(res.rawStdout.includes(JS_TRACE_MARKER));
    assert.ok(!res.cleanStdout.includes(JS_TRACE_MARKER));

    assert.ok(res.trace);
    assert.deepEqual(res.trace.varsHistory.count, [12]);
    assert.deepEqual(res.trace.varsHistory.label, ['Jobs']);
    assert.deepEqual(res.trace.varsHistory.branchCalls, [0, 1]);
    assert.equal(res.trace.branches.length, 1);
    assert.equal(res.trace.branches[0].taken, true);
  });

  it('captures JSX render(...) outputs and component names for React snippets', () => {
    const code = `
function StatusBadge({ status }: { status: string }) {
  const text = status.toUpperCase();
  return <span className="badge">{text}</span>;
}
const html = render(<StatusBadge status="ready" />);
console.log(html);
`;
    const res = runInstrumentedInVm(code, { jsx: true });
    assert.equal(res.error, undefined);
    assert.equal(res.cleanStdout, '<span class="badge">READY</span>');
    assert.ok(res.trace);
    assert.equal(res.trace.renders.length, 1);
    assert.equal(res.trace.renders[0].component, 'StatusBadge');
    assert.equal(res.trace.renders[0].html, '<span class="badge">READY</span>');
    assert.deepEqual(res.trace.varsHistory.text, ['READY']);
  });

  it('handles circular references, NaN/Infinity/undefined, Map/Set safely without throwing', () => {
    const code = `
const node: any = { name: 'root' };
node.self = node;
const infVal = Infinity;
const nanVal = NaN;
let unsetVal: unknown;
const s = new Set(['a', 'b']);
console.log('ok');
`;
    const res = runInstrumentedInVm(code);
    assert.equal(res.error, undefined);
    assert.equal(res.cleanStdout, 'ok');
    assert.ok(res.trace);
    const nodeSnap = res.trace.varsHistory.node?.slice(-1)[0] as any;
    assert.equal(nodeSnap.name, 'root');
    assert.equal(nodeSnap.self, '[Circular]');
    assert.deepEqual(res.trace.varsHistory.infVal, ['__PIN_INF__']);
    assert.deepEqual(res.trace.varsHistory.nanVal, ['__PIN_NaN__']);
    assert.deepEqual(res.trace.varsHistory.unsetVal, ['__PIN_UNDEF__']);
  });

  it('enforces hard 150-event cap and 24 KB payload cap on tight loops and large strings', () => {
    const hugeStr = 'x'.repeat(2000);
    const code = `
const big = ${JSON.stringify(hugeStr)};
for (let i = 0; i < 400; i++) {
  const item = big + i;
  if (i % 2 === 0) {
    const even = i;
  }
}
console.log('loop finished');
`;
    const res = runInstrumentedInVm(code);
    assert.equal(res.error, undefined);
    assert.equal(res.cleanStdout, 'loop finished');
    assert.ok(res.trace);
    assert.ok(res.trace.events.length <= JS_TRACE_MAX_EVENTS, `Expected <= ${JS_TRACE_MAX_EVENTS}, got ${res.trace.events.length}`);
    assert.equal(res.trace.truncated, true);

    const markerIdx = res.rawStdout.indexOf(JS_TRACE_MARKER);
    assert.ok(markerIdx !== -1);
    const rawJson = res.rawStdout.slice(markerIdx + JS_TRACE_MARKER.length);
    assert.ok(rawJson.length <= JS_TRACE_MAX_BYTES, `JSON payload ${rawJson.length} exceeded 24 KB cap`);
  });

  it('reconstructs chunked trace lines emitted inside Web Worker under MAX_LOG_CHAR', () => {
    const payload = JSON.stringify({
      events: [{ line: 1, hit: 1, kind: 'vars', vars: { total: 42 } }],
      outputs: ['Total = 42'],
      renders: [],
      truncated: false,
    });
    const mid = Math.floor(payload.length / 2);
    const stdout = [
      'Total = 42',
      `${JS_TRACE_CHUNK_MARKER}0/2:${payload.slice(0, mid)}`,
      `${JS_TRACE_CHUNK_MARKER}1/2:${payload.slice(mid)}`,
    ].join('\n');

    const parsed = parseJsTraceFromStdout(stdout);
    assert.equal(parsed.cleanStdout, 'Total = 42');
    assert.ok(parsed.trace);
    assert.deepEqual(parsed.trace.varsHistory.total, [42]);
  });

  it('captures error and partial trace when runtime exception occurs without swallowing error', () => {
    const code = `
const step = 1;
throw new Error('Boom at step 2');
`;
    const res = runInstrumentedInVm(code);
    assert.ok(res.error instanceof Error);
    assert.ok(String((res.error as Error).message).includes('Boom at step 2'));
    assert.ok(res.trace);
    assert.deepEqual(res.trace.varsHistory.step, [1]);
    assert.ok(res.trace.error?.includes('Boom at step 2'));
  });

  it('updates component-tree visual on live JSX render trace', () => {
    const spec = {
      template: 'component-tree',
      title: 'Badge Render Tree',
      nodes: [
        { id: 'App', name: '<App />' },
        { id: 'StatusBadge', name: '<StatusBadge />' },
      ],
      steps: [
        { at: 'say1', caption: 'Render badge.', activeId: 'App' },
        {
          at: 'say2',
          caption: 'Pass status prop.',
          activeId: 'StatusBadge',
          propsPassed: { from: 'App', to: 'StatusBadge', propName: 'status', value: { var: 'text', line: 2 } },
        },
      ],
    };
    const defaultVisual: LessonVisual = {
      template: 'component-tree',
      title: 'Badge Render Tree',
      nodes: spec.nodes,
      steps: [
        { at: 'say1', caption: 'Render badge.', activeId: 'App' },
        {
          at: 'say2',
          caption: 'Pass status prop.',
          activeId: 'StatusBadge',
          propsPassed: { from: 'App', to: 'StatusBadge', propName: 'status', value: 'IDLE' },
        },
      ],
    };
    const runRes = runInstrumentedInVm(
      `function StatusBadge({ status }: { status: string }) { const text = status.toUpperCase(); return <span>{text}</span>; }\nconsole.log(render(<StatusBadge status="shipped" />));`,
      { jsx: true }
    );
    const updated = applyJsTraceToVisual(spec, defaultVisual, runRes.trace, runRes.cleanStdout);
    assert.equal(updated.fallbackNote, null);
    if (updated.visual.template === 'component-tree') {
      assert.equal(updated.visual.steps[1].propsPassed?.value, 'SHIPPED');
      assert.ok(updated.visual.steps[1].reRenderingIds?.includes('StatusBadge'));
    }
  });

  it('unwraps { text } bindings in values and types so filled visuals never render [object Object]', () => {
    const spec = {
      template: 'architecture-map',
      title: 'Edge Pipeline',
      groups: [{ id: 'g', label: 'Edge' }],
      nodes: [{ id: 'n1', label: 'Edge Gate', groupId: 'g' }],
      steps: [
        {
          at: 'say1',
          caption: 'Edge verifies header.',
          activeNodeId: 'n1',
          values: { n1: { text: 'x-edge-verified' } },
        },
      ],
    };
    const rawDefault = JSON.parse(JSON.stringify(spec));
    const runRes = runInstrumentedInVm(`const ok = true;\nconsole.log(ok);`);
    const updated = applyJsTraceToVisual(spec, rawDefault, runRes.trace, runRes.cleanStdout);
    assert.equal(updated.fallbackNote, null);
    assert.equal((updated.visual as any).steps[0].values.n1, 'x-edge-verified');
  });
});
