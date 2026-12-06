import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import {
  VisualStage,
  isInteractiveTemplate,
  DecisionFlowTemplate,
  ArchitectureMapTemplate,
  AnalogySceneTemplate,
  FlowTemplate,
  StatesTemplate,
  applyJsTraceToVisual,
} from '../src/app/quests/lesson/components/visuals';
import {
  InlineFormattedText,
  stripInlineMarkdown,
} from '../src/app/quests/lesson/components/InlineFormattedText';
import {
  TEMPLATE_REGISTRY,
  getTemplateRegistryEntry,
  isRegisteredTemplate,
} from '../src/lib/visuals/registry';
import { visualSpecSchema } from '../src/lib/visuals/schema';
import { checkDayFile, COURSE_ALLOWED_TEMPLATES } from '../src/lib/visuals/gate';
import { getLongLesson } from '../src/lib/data/longLessons';
import type { FillRunContext } from '../src/lib/visuals/fill/types';
import type {
  DecisionFlowSpec,
  ArchitectureMapSpec,
  AnalogySceneSpec,
  AnalogySceneType,
  LessonVisual,
} from '../src/lib/types/lessonVisual';

function makeMockFillCtx(code: string, outputs: string[], vars: Record<string, Record<number, string>>): FillRunContext {
  return {
    part: {
      title: 'Mock React Part',
      say: ['Mock say'],
      example: 'Mock example',
      code,
      output: outputs.join('\n'),
      codeNotes: [],
      tryIt: 'Try it',
      check: { question: 'Q?', options: ['A', 'B', 'C', 'D'], answer: 0, why: 'Because A is correct.' },
    } as any,
    async getBaseRun() {
      return { language: 'python', output: outputs.join('\n'), error: '' };
    },
    async getRunForStep() {
      return { language: 'python', output: outputs.join('\n'), error: '' };
    },
    async runSnippet() {
      return { language: 'python', output: outputs.join('\n'), error: '' };
    },
    resolveBinding(binding: any) {
      if ('text' in binding) return binding.text;
      if ('out' in binding) return outputs[binding.out - 1] ?? '';
      if ('var' in binding) return vars[binding.var]?.[binding.line] ?? binding.var;
      return '';
    },
  };
}

describe('React Dynamic Visual Templates, Registry, Gate v2 & Inline Formatting', () => {
  it('keeps Object.keys(TEMPLATE_REGISTRY).length === 5 while registering all 17 spec templates', () => {
    assert.deepEqual(Object.keys(TEMPLATE_REGISTRY), ['flow', 'boxes', 'table', 'letters', 'compare']);
    assert.equal(Object.keys(TEMPLATE_REGISTRY).length, 5);

    const allExpected = [
      'flow', 'boxes', 'table', 'letters', 'compare',
      'cells', 'stack-queue', 'tree-graph', 'bars', 'sequence', 'states',
      'component-tree', 'workflow', 'wireframe',
      'decision-flow', 'architecture-map', 'analogy-scene',
    ];
    for (const name of allExpected) {
      assert.equal(isRegisteredTemplate(name), true, `${name} must be registered`);
      const entry = getTemplateRegistryEntry(name);
      assert.ok(entry, `Registry entry missing for ${name}`);
      assert.equal(typeof entry.fill, 'function', `${name} must provide fill function`);
      assert.ok(entry.specSchema, `${name} must provide specSchema`);
    }
  });

  it('unlocks all 12 React templates in COURSE_ALLOWED_TEMPLATES["react-basics"]', () => {
    const allowed = COURSE_ALLOWED_TEMPLATES['react-basics'];
    for (const t of [
      'component-tree', 'wireframe', 'flow', 'boxes', 'compare', 'states',
      'sequence', 'workflow', 'tree-graph',
      'decision-flow', 'architecture-map', 'analogy-scene',
    ]) {
      assert.ok(allowed.includes(t), `react-basics must allow "${t}"`);
      assert.equal(isInteractiveTemplate(t) || !['decision-flow', 'architecture-map', 'analogy-scene'].includes(t), true);
    }
    assert.equal(isInteractiveTemplate('decision-flow'), true);
    assert.equal(isInteractiveTemplate('architecture-map'), true);
    assert.equal(isInteractiveTemplate('analogy-scene'), true);
  });

  it('validates, fills, and SSR-renders DecisionFlowTemplate with diamond Yes/No branches and loop-backs', async () => {
    const spec: DecisionFlowSpec = {
      template: 'decision-flow',
      title: 'Auth Retry Branch Flow',
      nodes: [
        { id: 'start', label: 'Request', shape: 'start', tappable: false },
        { id: 'check', label: 'token', shape: 'decision', tappable: false },
        { id: 'ok', label: 'Dashboard', shape: 'end', tappable: false },
        { id: 'retry', label: 'Refresh', shape: 'connector', tappable: false },
      ],
      edges: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'ok', label: 'Yes' },
        { from: 'check', to: 'retry', label: 'No' },
        { from: 'retry', to: 'check', label: 'Retry', isLoop: true },
      ],
      steps: [
        {
          at: 'say1',
          caption: 'Incoming request enters the authentication guard.',
          activeNodeId: 'check',
          activeEdge: ['start', 'check'],
          values: { check: { var: 'hasToken', line: 2 } },
          branchLabel: { text: 'checking token' },
          tone: 'data',
        },
        {
          at: 'say2',
          caption: 'Missing token takes the No branch and loops back after refresh.',
          activeNodeId: 'retry',
          activeEdge: ['check', 'retry'],
          visitedNodeIds: ['start', 'check'],
          values: { check: { var: 'hasToken', line: 2 }, retry: { out: 1 } },
          branchLabel: 'No -> Refresh',
          tone: 'error',
        },
      ],
    };

    assert.equal(visualSpecSchema.safeParse(spec).success, true);
    const entry = getTemplateRegistryEntry('decision-flow')!;
    const filled = await entry.fill(spec, makeMockFillCtx('const hasToken = false;', ['retrying'], { hasToken: { 2: 'false' } }));
    assert.equal(filled.template, 'decision-flow');

    const stageHtml = renderToStaticMarkup(
      React.createElement(VisualStage, {
        visual: filled,
        currentStepIndex: 1,
        onStepChange: () => {},
        isManualOverride: false,
        onSyncWithVoice: () => {},
        highlightedLabel: null,
        onShapeTap: () => {},
      })
    );
    assert.ok(stageHtml.includes('data-testid="visual-template-decision-flow"'));
    assert.ok(stageHtml.includes('data-testid="decision-flow-template-root"'));
    assert.ok(stageHtml.includes('data-node-shape="decision"'));
    assert.ok(stageHtml.includes('Yes'));
    assert.ok(stageHtml.includes('Retry'));
    assert.ok(stageHtml.includes('retrying'));
  });

  it('validates, fills, and SSR-renders ArchitectureMapTemplate with grouped boundaries and traveling packets', async () => {
    const spec: ArchitectureMapSpec = {
      template: 'architecture-map',
      title: 'Full-Stack Request Topology',
      groups: [
        { id: 'client', label: 'Client', tone: 'data' },
        { id: 'edge', label: 'Edge CDN', tone: 'ok' },
        { id: 'db', label: 'Postgres', tone: 'idle' },
      ],
      nodes: [
        { id: 'ui', label: 'ReactUI', groupId: 'client', subtitle: 'Browser DOM', badge: 'CSR', tappable: false },
        { id: 'gw', label: 'Gateway', groupId: 'edge', subtitle: 'JWT Auth', tappable: false },
        { id: 'pg', label: 'JobsDB', groupId: 'db', subtitle: 'Read Pool', tappable: false },
      ],
      edges: [
        { from: 'ui', to: 'gw', label: 'HTTPS' },
        { from: 'gw', to: 'pg', label: 'SQL', dashed: true },
      ],
      steps: [
        {
          at: 'say1',
          caption: 'Browser dispatches JSON request to Edge Gateway.',
          activeGroupId: 'edge',
          activeNodeId: 'gw',
          activeEdge: ['ui', 'gw'],
          packetLabel: 'GET /api/jobs',
          values: { gw: { out: 1 } },
          badges: { ui: { text: 'ACTIVE' } },
          tone: 'data',
        },
        {
          at: 'say2',
          caption: 'Gateway queries read replica over pooled connection.',
          activeGroupId: 'db',
          activeNodeId: 'pg',
          activeEdges: [['gw', 'pg']],
          packetLabel: { out: 2 },
          values: { pg: { var: 'rows', line: 3 } },
          tone: 'ok',
        },
      ],
    };

    assert.equal(visualSpecSchema.safeParse(spec).success, true);
    const entry = getTemplateRegistryEntry('architecture-map')!;
    const filled = await entry.fill(spec, makeMockFillCtx('const rows = 5;', ['200 OK', '5 rows'], { rows: { 3: '5' } }));
    const html = renderToStaticMarkup(
      React.createElement(ArchitectureMapTemplate, {
        groups: filled.groups,
        nodes: filled.nodes,
        edges: filled.edges,
        step: filled.steps[1],
        highlightedLabel: 'JobsDB',
        onShapeTap: () => {},
      })
    );
    assert.ok(html.includes('data-testid="architecture-map-template-root"'));
    assert.ok(html.includes('CLIENT'));
    assert.ok(html.includes('EDGE CDN'));
    assert.ok(html.includes('animateMotion'));
    assert.ok(html.includes('5 rows'));
  });

  it('validates, fills, and SSR-renders all 6 AnalogySceneTemplate sceneType engines', async () => {
    const sceneTypes: AnalogySceneType[] = [
      'family-tree',
      'kitchen-queue',
      'security-gate',
      'conveyor-belt',
      'locker-room',
      'traffic-router',
    ];

    for (const sceneType of sceneTypes) {
      const spec: AnalogySceneSpec = {
        template: 'analogy-scene',
        title: `Scene ${sceneType}`,
        sceneType,
        nodes: [
          { id: 'a', label: 'Parent', role: 'Root', tappable: false },
          { id: 'b', label: 'Child', parentId: 'a', role: 'Leaf', tappable: false },
          { id: 'c', label: 'Sibling', parentId: 'a', role: 'Leaf', tappable: false },
        ],
        edges: [['a', 'b'], ['a', 'c']],
        steps: [
          {
            at: 'say1',
            caption: `Initial ${sceneType} state.`,
            activeId: 'a',
            callout: 'Passing props down',
            statusBadge: 'ALLOW',
            values: { a: { var: 'x', line: 1 } },
            tone: 'data',
          },
          {
            at: 'say2',
            caption: `Updated ${sceneType} state.`,
            activeId: 'b',
            activePath: ['a', 'b'],
            callout: { out: 1 },
            statusBadge: 'DONE',
            tone: 'ok',
          },
        ],
      };

      assert.equal(visualSpecSchema.safeParse(spec).success, true, `${sceneType} schema failed`);
      const entry = getTemplateRegistryEntry('analogy-scene')!;
      const filled = await entry.fill(spec, makeMockFillCtx('const x = 1;', ['Updated!'], { x: { 1: '1' } }));
      const stageHtml = renderToStaticMarkup(
        React.createElement(VisualStage, {
          visual: filled,
          currentStepIndex: 1,
          onStepChange: () => {},
          isManualOverride: false,
          onSyncWithVoice: () => {},
          highlightedLabel: null,
          onShapeTap: () => {},
        })
      );
      assert.ok(stageHtml.includes(`data-scene-type="${sceneType}"`), `Missing sceneType ${sceneType}`);
      assert.ok(stageHtml.includes('Updated!'));
      assert.ok(stageHtml.includes('DONE'));
    }
  });

  it('validates Gate v2 rules R3/R6/R8/R9 on decision-flow, architecture-map, and analogy-scene', () => {
    const lesson = getLongLesson('react-basics', 1)!;
    assert.ok(lesson);

    const makeHash = (code?: string) =>
      crypto.createHash('sha256').update(code || '').digest('hex');

    const stopWords = new Set(['this', 'that', 'with', 'from', 'have', 'were', 'what', 'when', 'your', 'will', 'then', 'them', 'they', 'some', 'each', 'also', 'just', 'into', 'only', 'more', 'here', 'make', 'like', 'than', 'been', 'there', 'their', 'which', 'about', 'would', 'could', 'should', 'other', 'these', 'those', 'after', 'first', 'where', 'while', 'being', 'does', 'doing', 'look', 'same', 'over', 'such', 'most']);
    const pickWordFromText = (txt: string): string => {
      const words = (txt.match(/\b[A-Za-z]{5,}\b/g) || []).filter((w) => !stopWords.has(w.toLowerCase()));
      return words[0] || 'browser';
    };

    const dayFile: any = {
      schemaVersion: 1,
      prefix: 'react-basics',
      day: 1,
      promptSha: 'test',
      model: 'test',
      entries: lesson.parts.map((part, idx) => {
        const w1 = pickWordFromText(part.say?.[0] || part.title);
        const w2 = pickWordFromText(part.say?.[1] || part.say?.[0] || part.title);
        const cap1 = `Walk through how ${w1} handles incoming values cleanly.`;
        const cap2 = `Verify ${w2} routes outputs accurately across stages.`;
        if (idx === 0) {
          return {
            partTitle: part.title,
            codeHash: makeHash(part.code),
            spec: {
              template: 'decision-flow',
              title: 'Decision Flow Check',
              nodes: [
                { id: 'n1', label: w1, shape: 'decision', tappable: true },
                { id: 'n2', label: 'Done', shape: 'end', tappable: false },
              ],
              edges: [{ from: 'n1', to: 'n2', label: 'Yes' }],
              steps: [
                { at: 'say1', caption: cap1, activeNodeId: 'n1', values: { n1: { text: w1 } } },
                { at: 'say2', caption: cap2, activeNodeId: 'n2', branchLabel: { out: 1 } },
              ],
            },
            filled: { steps: [{ values: { n1: w1 } }, { values: { n1: 'ok' } }] },
          };
        }
        if (idx === 1) {
          return {
            partTitle: part.title,
            codeHash: makeHash(part.code),
            spec: {
              template: 'architecture-map',
              title: 'Arch Map Check',
              groups: [{ id: 'g1', label: 'ClientTier' }],
              nodes: [{ id: 'n1', label: w1, groupId: 'g1', tappable: true }],
              edges: [],
              steps: [
                { at: 'say1', caption: cap1, activeNodeId: 'n1', packetLabel: { text: w1 } },
                { at: 'say2', caption: cap2, activeNodeId: 'n1', badges: { n1: { out: 1 } } },
              ],
            },
            filled: { steps: [{ values: { n1: w1 } }, { values: { n1: 'done' } }] },
          };
        }
        return {
          partTitle: part.title,
          codeHash: makeHash(part.code),
          spec: {
            template: 'analogy-scene',
            title: 'Analogy Scene Check',
            sceneType: 'traffic-router',
            actors: [{ id: 'a1', label: w1, tappable: true }],
            steps: [
              { at: 'say1', caption: cap1, activeId: 'a1', callout: { text: w1 } },
              { at: 'say2', caption: cap2, activeId: 'a1', statusBadge: { out: 1 } },
            ],
          },
          filled: { steps: [{ values: { a1: w1 } }, { values: { a1: 'done' } }] },
        };
      }),
    };

    const validRes = checkDayFile(dayFile);
    assert.deepEqual(validRes.errors, []);
    assert.equal(validRes.passed, true);

    // R8 failure when tappable label is absent from part text
    const badR8 = structuredClone(dayFile);
    badR8.entries[0].spec.nodes[0].label = 'MissingGhostSymbolXyz';
    const r8Res = checkDayFile(badR8);
    assert.equal(r8Res.passed, false);
    assert.ok(r8Res.errors.some((e) => e.startsWith('R8:')));

    // R3 failure when > 6 shapes
    const badR3 = structuredClone(dayFile);
    const w3 = pickWordFromText(lesson.parts[2].say?.[0] || lesson.parts[2].title);
    badR3.entries[2].spec.actors = Array.from({ length: 7 }, (_, i) => ({
      id: `a${i}`,
      label: w3,
      tappable: false,
    }));
    const r3Res = checkDayFile(badR3);
    assert.equal(r3Res.passed, false);
    assert.ok(r3Res.errors.some((e) => e.startsWith('R3:')));

    // R6 failure when text binding is not verbatim in part
    const badR6 = structuredClone(dayFile);
    badR6.entries[1].spec.steps[0].packetLabel = { text: 'NotAnywhereInPartText999' };
    const r6Res = checkDayFile(badR6);
    assert.equal(r6Res.passed, false);
    assert.ok(r6Res.errors.some((e) => e.startsWith('R6:')));

    // R9 failure when invalid tone is set on node/group
    const badR9 = structuredClone(dayFile);
    badR9.entries[1].spec.groups[0].tone = 'neon-pink';
    const r9Res = checkDayFile(badR9);
    assert.equal(r9Res.passed, false);
    assert.ok(r9Res.errors.some((e) => e.startsWith('R9:')));
  });

  it('upgrades FlowTemplate (activeArrow + feedback connectors) and StatesTemplate (st.summary)', () => {
    const flowHtml = renderToStaticMarkup(
      React.createElement(FlowTemplate, {
        nodes: [
          { id: 'n1', label: 'Browser' },
          { id: 'n2', label: 'Cache' },
          { id: 'n3', label: 'Server' },
        ],
        step: {
          at: 'say1',
          caption: 'Retry loops back from Server to Browser.',
          values: { n1: 'req', n2: 'miss', n3: '503' },
          tones: { n1: 'data', n2: 'idle', n3: 'error' },
          activeArrow: ['n3', 'n1'],
          highlights: ['n3'],
        },
        highlightedLabel: null,
      })
    );
    assert.ok(flowHtml.includes('data-flow-layout="linear"'));
    assert.ok(flowHtml.includes('data-testid="flow-feedback-connectors"'));
    assert.ok(flowHtml.includes('Server'));
    assert.ok(flowHtml.includes('Browser'));

    const statesHtml = renderToStaticMarkup(
      React.createElement(StatesTemplate, {
        states: [
          { id: 'idle', label: 'IDLE', summary: 'Waiting for click' },
          { id: 'loading', label: 'LOADING', summary: 'Fetching JSON' },
        ],
        step: {
          at: 'say1',
          caption: 'Transitions to loading.',
          currentState: 'loading',
          transition: { from: 'idle', to: 'loading', label: 'FETCH' },
          tone: 'data',
        },
      })
    );
    assert.ok(statesHtml.includes('data-testid="state-summary-idle"'));
    assert.ok(statesHtml.includes('Waiting for click'));
    assert.ok(statesHtml.includes('data-testid="state-summary-loading"'));
    assert.ok(statesHtml.includes('Fetching JSON'));
  });

  it('InlineFormattedText renders **bold** and `code` cleanly and stripInlineMarkdown strips delimiters', () => {
    const html = renderToStaticMarkup(
      React.createElement(InlineFormattedText, {
        text: 'Use **state `count`** and `2 ** 3` safely with <script>alert(1)</script>!',
      })
    );
    assert.ok(html.includes('<strong'));
    assert.ok(html.includes('<code'));
    assert.ok(html.includes('2 ** 3'));
    assert.ok(!html.includes('<script>'));
    assert.ok(html.includes('&lt;script&gt;'));

    assert.equal(
      stripInlineMarkdown('Use **state `count`** and `2 ** 3` cleanly.'),
      'Use state count and 2 ** 3 cleanly.'
    );
  });

  it('applyJsTraceToVisual dynamically updates decision-flow branches, values, states, and handles missing symbols safely', () => {
    const decisionSpec: DecisionFlowSpec = {
      template: 'decision-flow',
      title: 'Threshold Guard',
      nodes: [
        { id: 'd1', label: 'isReady', shape: 'decision' },
        { id: 'yes', label: 'Render', shape: 'end' },
        { id: 'no', label: 'Fallback', shape: 'end' },
      ],
      edges: [
        { from: 'd1', to: 'yes', label: 'Yes' },
        { from: 'd1', to: 'no', label: 'No' },
      ],
      steps: [
        {
          at: 'say1',
          caption: 'Check threshold.',
          activeNodeId: 'yes',
          activeEdge: ['d1', 'yes'],
          values: { d1: { var: 'ready', line: 1 } },
        },
        {
          at: 'say2',
          caption: 'Route result.',
          activeNodeId: 'yes',
          activeEdge: ['d1', 'yes'],
          values: { d1: { var: 'ready', line: 1 }, yes: { out: 1 } },
        },
      ],
    };

    const defaultDecisionVisual: LessonVisual = {
      template: 'decision-flow',
      title: 'Threshold Guard',
      nodes: decisionSpec.nodes,
      edges: decisionSpec.edges,
      steps: [
        { at: 'say1', caption: 'Check threshold.', activeNodeId: 'yes', activeEdge: ['d1', 'yes'], values: { d1: 'true' } },
        { at: 'say2', caption: 'Route result.', activeNodeId: 'yes', activeEdge: ['d1', 'yes'], values: { d1: 'true', yes: 'OK' } },
      ],
    };

    const falseBranchRes = applyJsTraceToVisual(decisionSpec, defaultDecisionVisual, {
      events: [
        { line: 1, hit: 1, kind: 'vars', vars: { ready: false } },
        { line: 2, hit: 1, kind: 'branch', taken: false, expr: 'ready' },
      ],
      outputs: ['FALLBACK'],
      renders: [],
      branches: [{ line: 2, expr: 'ready', taken: false }],
      varsHistory: { ready: [false] },
      truncated: false,
    });
    assert.equal(falseBranchRes.fallbackNote, null);
    assert.equal(falseBranchRes.visual.template, 'decision-flow');
    if (falseBranchRes.visual.template === 'decision-flow') {
      assert.equal(falseBranchRes.visual.steps[1].values?.d1, 'false');
      assert.deepEqual(falseBranchRes.visual.steps[1].activeEdge, ['d1', 'no']);
      assert.equal(falseBranchRes.visual.steps[1].activeNodeId, 'no');
    }

    // Missing required symbol triggers clear fallback notice
    const missingSymRes = applyJsTraceToVisual(decisionSpec, defaultDecisionVisual, {
      events: [{ line: 1, hit: 1, kind: 'vars', vars: { otherVar: 123 } }],
      outputs: ['123'],
      renders: [],
      branches: [],
      varsHistory: { otherVar: [123] },
      truncated: false,
    });
    assert.ok(missingSymRes.fallbackNote && missingSymRes.fallbackNote.includes('changed the names'));

    // Conceptual { text } only visual produces NO spurious fallback notice
    const conceptualSpec: ArchitectureMapSpec = {
      template: 'architecture-map',
      title: 'Conceptual Map',
      groups: [{ id: 'g1', label: 'Client' }],
      nodes: [{ id: 'n1', label: 'UI', groupId: 'g1' }],
      edges: [],
      steps: [
        { at: 'say1', caption: 'Step 1.', packetLabel: { text: 'HTTP' } },
        { at: 'say2', caption: 'Step 2.', packetLabel: { text: 'JSON' } },
      ],
    };
    const conceptualVis: LessonVisual = {
      template: 'architecture-map',
      title: 'Conceptual Map',
      groups: conceptualSpec.groups,
      nodes: conceptualSpec.nodes,
      edges: [],
      steps: [
        { at: 'say1', caption: 'Step 1.', packetLabel: 'HTTP' },
        { at: 'say2', caption: 'Step 2.', packetLabel: 'JSON' },
      ],
    };
    const conceptualRes = applyJsTraceToVisual(conceptualSpec, conceptualVis, {
      events: [{ line: 1, hit: 1, kind: 'vars', vars: { foo: 1 } }],
      outputs: [],
      renders: [],
      branches: [],
      varsHistory: { foo: [1] },
      truncated: false,
    });
    assert.equal(conceptualRes.fallbackNote, null);
  });
});
