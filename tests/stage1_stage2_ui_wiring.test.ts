import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import vm from 'node:vm';

import { LessonPuzzleStage } from '../src/components/quests/puzzle/LessonPuzzleStage';
import type { LessonPuzzleSpec } from '../src/lib/puzzles/lessonPuzzleEngine';
import {
  InlineFormattedText,
  stripInlineMarkdown,
} from '../src/app/quests/lesson/components/InlineFormattedText';
import { LessonContentRenderer } from '../src/app/quests/lesson/components/LessonContentRenderer';
import { synthesizeLongLessonVisual } from '../src/lib/visuals/loadVisuals';
import {
  instrumentJsForTrace,
  parseJsTraceFromStdout,
  applyJsTraceToVisual,
} from '../src/lib/visuals/trace/jsTracer';
import type { LessonVisual } from '../src/lib/types/lessonVisual';

describe('Stage 1 & 2 UI Wiring Verification Suite', () => {
  it('LessonPuzzleStage hides decoy color, TRAP/MYTH badges, Decoy: prefix, and trap explanation before evaluation', () => {
    const puzzle: LessonPuzzleSpec = {
      id: 'react-basics-puzzle-d5',
      title: 'React State Update Pipeline',
      missionPrompt: 'Order the valid state transition steps and ignore the broken block.',
      type: 'state-switcher',
      domain: 'react',
      blocks: [
        {
          id: 'b-init',
          label: '1. Declare useState Hook',
          subtext: 'useState(0) returns tuple',
          color: 'cyan',
          category: 'init',
          badge: 'HOOK',
          explanation: 'Initializes component state safely.',
        },
        {
          id: 'b-update',
          label: '2. Queue Immutable Update',
          subtext: 'setCount(c => c + 1)',
          color: 'emerald',
          category: 'transform',
          badge: 'STATE',
          explanation: 'Schedules a clean React re-render.',
        },
        {
          id: 'b-decoy',
          label: 'Mutate Count Directly',
          subtext: 'Decoy: Anti-Pattern Mutation',
          color: 'rose',
          category: 'decoy',
          badge: 'TRAP',
          analogy: 'Forbidden shortcut analogy that leaks decoy status',
          explanation: 'Trap: React skips re-rendering mutated references.',
        },
      ],
      correctOrder: ['b-init', 'b-update'],
      decoyBlockIds: ['b-decoy'],
      hint: 'Keep state updates pure and immutable.',
      successExplanation: 'Pure functional updaters trigger deterministic re-renders.',
    };

      const html = renderToStaticMarkup(
      React.createElement(LessonPuzzleStage, {
        puzzle: {
          ...puzzle,
          missionPrompt: 'Order the valid state steps — skip the mutable TRAP!',
        },
        teacherAccent: '#38bdf8',
        onPuzzleSolved: () => {},
      })
    );

    assert.ok(html.includes('data-testid="lesson-puzzle-stage"'));
    assert.ok(html.includes('Mutate Count Directly'));
    assert.ok(html.includes('Anti-Pattern Mutation'));
    assert.ok(html.includes('HOOK'));

    // Zero pre-evaluation decoy spoilers (even in missionPrompt)
    assert.equal(html.includes('TRAP'), false, 'TRAP badge and prompt token must stay hidden before evaluation');
    assert.equal(html.includes('Decoy:'), false, 'Decoy: prefix must stay stripped before evaluation');
    assert.equal(html.includes('#f43f5e'), false, 'Rose border color must stay masked before evaluation');
    assert.equal(html.includes('#fb7185'), false, 'Rose text color must stay masked before evaluation');
    assert.equal(
      html.includes('Trap: React skips re-rendering mutated references.'),
      false,
      'Decoy explanation must stay hidden before evaluation'
    );
  });

  it('InlineFormattedText renders bold and code markup cleanly while stripInlineMarkdown strips delimiters for TTS', () => {
    const raw = 'Call **useState** to store `count` and avoid mutating **props** directly.';
    const stripped = stripInlineMarkdown(raw);
    assert.equal(stripped, 'Call useState to store count and avoid mutating props directly.');
    assert.equal(stripped.includes('**'), false);
    assert.equal(stripped.includes('`'), false);

    const html = renderToStaticMarkup(React.createElement(InlineFormattedText, { text: raw }));
    assert.match(html, /<strong[^>]*>useState<\/strong>/);
    assert.ok(html.includes('<code'));
    assert.ok(html.includes('count'));
    assert.equal(html.includes('**'), false);
    assert.equal(html.includes('`count`'), false);
  });

  it('LessonContentRenderer formats markdown in explanation/MCQ and displays summary + projectStep takeaways on final slide', () => {
    const visual = synthesizeLongLessonVisual('react-basics', 2, 0, {
      title: 'JavaScript Closures in Handlers',
    });

    const html = renderToStaticMarkup(
      React.createElement(LessonContentRenderer, {
        userId: 'u1',
        teacherId: 'kashyap',
        teacher: { name: 'Kashyap', avatar: '👨‍🏫', accent: '#38bdf8' },
        questId: 'react-basics-lecture1-day-2',
        questData: { title: 'JS Foundations', desc: 'Master **closures** and `map()`.' },
        currentSlide: 1,
        slides: [
          {
            title: 'Closures & Callback Functions',
            explain: ['Use **closures** so `onClick` remembers outer state cleanly.'],
            bulletPoints: ['Capture **state** cleanly inside event handlers.'],
            example: 'A vending machine button keeping track of its slot price.',
            codeExample: 'const count = 1;\nconsole.log(count);',
            codeNotes: [{ line: 1, note: 'Declares **immutable** binding `count`.' }],
            tryIt: 'Update `count` to `2` and click Run.',
            visualKey: 'react-basics:2:0',
            visual,
            lessonSummary: ['Closures capture lexical scope safely', 'Prefer `const` for unchanged references'],
            lessonProjectStep: {
              title: 'Day 2 Task Tracker Logic',
              description: 'Wire **filterTasks** using `Array.filter`.',
              deliverable: 'Pure filter helper in `src/utils/tasks.js`',
            },
            mcq: {
              question: 'What does a **closure** retain access to after returning?',
              options: ['Its `lexical` scope variables', 'Only global variables', 'Unmounted DOM nodes'],
              answerIndex: 0,
              explanation: 'A closure retains references from its lexical scope.',
            },
          },
        ],
        slidesLoading: false,
        syllabus: ['Closures & Callback Functions'],
        isPlaying: false,
        setIsPlaying: () => {},
        latestAIResponse: '',
        getSpeakerText: () => 'Lesson',
        isInteractive: false,
        setIsInteractive: () => {},
        chatMessages: [],
        setChatMessages: () => {},
        chatLoading: false,
        chatInput: '',
        setChatInput: () => {},
        chatBottomRef: { current: null },
        isRecording: false,
        startVoiceInput: () => {},
        sendInteractiveMessage: async () => {},
        understandingConfirmed: {},
        setUnderstandingConfirmed: () => {},
        handleNextSlide: () => {},
        codeRunning: {},
        codeOutputs: {},
        simulateCodeRun: () => {},
        isLastSlide: true,
        examPassed: false,
        examFailed: false,
        setExamFailed: () => {},
        examCorrectCount: 0,
        setExamCorrectCount: () => {},
        setExamAnswers: () => {},
        onReviewLesson: () => {},
        examQuestionIndex: 0,
        setExamQuestionIndex: () => {},
        selectedMcqAnswer: null,
        setSelectedMcqAnswer: () => {},
        mcqChecked: false,
        setMcqChecked: () => {},
        mcqIsCorrect: false,
        setMcqIsCorrect: () => {},
        setExamPassed: () => {},
        playChime: () => {},
        launchConfetti: () => {},
      } as any)
    );

    assert.match(html, /<strong[^>]*>closures<\/strong>/);
    assert.match(html, /<strong[^>]*>state<\/strong>/);
    assert.ok(html.includes('<code'));
    assert.match(html, /<strong[^>]*>closure<\/strong>/);
    assert.ok(html.includes('data-testid="lesson-final-takeaways"'));
    assert.ok(html.includes('Closures capture lexical scope safely'));
    assert.ok(html.includes('Day 2 Task Tracker Logic'));
    assert.match(html, /<strong[^>]*>filterTasks<\/strong>/);
    assert.equal(html.includes('**closures**'), false);
    assert.equal(html.includes('**closure**'), false);
  });

  it('renderWithTappableWords preserves **bold** and `code` spans when tappable labels match inside them', () => {
    const boxesVisual: LessonVisual = {
      template: 'boxes',
      title: 'Cents & Empty Guard',
      boxes: [
        { id: 'empty', label: 'empty', tappable: true },
        { id: 'effectiveCents', label: 'effectiveCents', tappable: true },
      ],
      steps: [
        {
          at: 'say1',
          caption: 'Check cents.',
          values: { empty: 'false', effectiveCents: '15000' },
        },
      ],
    };

    const html = renderToStaticMarkup(
      React.createElement(LessonContentRenderer, {
        userId: 'u1',
        teacherId: 'kashyap',
        teacher: { name: 'Kashyap', avatar: '👨‍🏫', accent: '#38bdf8' },
        questId: 'react-basics-lecture1-day-60',
        questData: { title: 'Capstone', desc: 'Gate checks' },
        currentSlide: 1,
        slides: [
          {
            title: 'SLA Scorecard',
            explain: [
              '- **Empty-Array Guard**: yield `effectiveCents = 15000` without repeating effectiveCents twice!',
            ],
            bulletPoints: [],
            example: 'Checklist.',
            codeExample: 'const effectiveCents = 15000;',
            codeNotes: [],
            tryIt: 'Run.',
            visualKey: 'react-basics:60:2',
            visual: boxesVisual,
            mcq: {
              question: 'Why?',
              options: ['A', 'B'],
              answerIndex: 0,
              explanation: 'Clean.',
            },
          },
        ],
        slidesLoading: false,
        syllabus: ['SLA Scorecard'],
        isPlaying: false,
        setIsPlaying: () => {},
        latestAIResponse: '',
        getSpeakerText: () => 'Lesson',
        isInteractive: false,
        setIsInteractive: () => {},
        chatMessages: [],
        setChatMessages: () => {},
        chatLoading: false,
        chatInput: '',
        setChatInput: () => {},
        chatBottomRef: { current: null },
        isRecording: false,
        startVoiceInput: () => {},
        sendInteractiveMessage: async () => {},
        understandingConfirmed: {},
        setUnderstandingConfirmed: () => {},
        handleNextSlide: () => {},
        codeRunning: {},
        codeOutputs: {},
        simulateCodeRun: () => {},
        isLastSlide: false,
        examPassed: false,
        examFailed: false,
        setExamFailed: () => {},
        examCorrectCount: 0,
        setExamCorrectCount: () => {},
        setExamAnswers: () => {},
        onReviewLesson: () => {},
        examQuestionIndex: 0,
        setExamQuestionIndex: () => {},
        selectedMcqAnswer: null,
        setSelectedMcqAnswer: () => {},
        mcqChecked: false,
        setMcqChecked: () => {},
        mcqIsCorrect: false,
        setMcqIsCorrect: () => {},
        setExamPassed: () => {},
        playChime: () => {},
        launchConfetti: () => {},
      } as any)
    );

    assert.equal(html.includes('**Empty-Array Guard**'), false);
    assert.equal(html.includes('`effectiveCents'), false);
    assert.equal(html.includes('15000`'), false);
    assert.match(html, /<strong[^>]*>.*tappable-word-empty.*-Array Guard<\/strong>/);
    assert.match(html, /<code[^>]*>.*tappable-word-effectivecents.* = 15000<\/code>/);
    const effectiveBtnMatches = html.match(/data-testid="tappable-word-effectivecents"/g) || [];
    assert.equal(effectiveBtnMatches.length, 1, 'Rule 3: underline only first match per paragraph');
  });

  it('instrumentJsForTrace + applyJsTraceToVisual updates decision-flow visual dynamically on edited values', () => {
    const spec = {
      template: 'decision-flow',
      title: 'Auth Guard Flow',
      nodes: [
        { id: 'start', label: 'Incoming Req', shape: 'start' },
        { id: 'check', label: 'role === "admin"?', shape: 'decision' },
        { id: 'allow', label: 'Grant Access', shape: 'end' },
      ],
      edges: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'allow', label: 'Yes' },
      ],
      steps: [
        {
          at: 'say1',
          caption: 'Inspect incoming role value.',
          activeNodeId: 'check',
          values: { start: { var: 'role', line: 1 } },
        },
        {
          at: 'say2',
          caption: 'Branch evaluation result.',
          activeNodeId: 'allow',
          values: { allow: { var: 'status', line: 2 } },
        },
      ],
    };

    const defaultVisual: LessonVisual = {
      template: 'decision-flow',
      title: 'Auth Guard Flow',
      nodes: spec.nodes as any,
      edges: spec.edges as any,
      steps: [
        { at: 'say1', caption: 'Inspect incoming role value.', activeNodeId: 'check', values: { start: 'guest' } },
        { at: 'say2', caption: 'Branch evaluation result.', activeNodeId: 'allow', values: { allow: '403' } },
      ],
    };

    const editedCode = `const role = 'admin';\nconst status = role === 'admin' ? '200 OK' : '403 Forbidden';\nconsole.log(status);`;
    const instrumented = instrumentJsForTrace(editedCode);
    const logs: string[] = [];
    vm.runInNewContext(instrumented, {
      console: { log: (...args: unknown[]) => logs.push(args.map(String).join(' ')) },
    });

    const parsed = parseJsTraceFromStdout(logs.join('\n'));
    assert.equal(parsed.cleanStdout, '200 OK');
    const updated = applyJsTraceToVisual(spec, defaultVisual, parsed.trace, parsed.cleanStdout);
    assert.equal(updated.fallbackNote, null);
    if (updated.visual.template === 'decision-flow') {
      assert.equal(updated.visual.steps[0].values?.start, 'admin');
      assert.equal(updated.visual.steps[1].values?.allow, '200 OK');
    }
  });
});
