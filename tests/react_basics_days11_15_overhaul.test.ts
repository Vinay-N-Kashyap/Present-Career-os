import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';

import { REACT_LONG_LESSONS } from '../src/lib/data/reactLongLessons';
import { REACT_30_DAYS_CONFIGS, REACT_30_DAYS_QUESTS } from '../src/lib/data/react30DayData';
import { gradeNonCodingExam } from '../src/lib/courses/gradeTest';
import { getLongLesson } from '../src/lib/data/longLessons';
import { loadDayFile, getVisual, clearDayFileCache } from '../src/lib/visuals/loadVisuals';
import { checkDayFile } from '../src/lib/visuals/gate';
import { visualSpecSchema } from '../src/lib/visuals/schema';
import { isCourseVisualsEnabled } from '../src/lib/visuals/enabledCourses';
import { executeTypeScriptTask } from '../src/lib/code/runners/webTaskRunner';
import { formatLogArgs } from '../src/lib/code/sandbox/logFormat';

const OVERHAULED_BLOCK3_DAYS = new Set([11, 12, 13, 14, 15]);

function runLikeSandbox(code: string): string {
  const out: string[] = [];
  const sandbox = {
    console: { log: (...args: unknown[]) => out.push(formatLogArgs(args)) },
    URLSearchParams
  };
  vm.runInNewContext(code, sandbox, { timeout: 2000 });
  return out.join('\n');
}

test('Block 3 (Days 11–15) React Modernization: Invariants, Word Counts & Pedagogical Depth', () => {
  for (let day = 11; day <= 15; day++) {
    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day);
    assert.ok(lesson, `Day ${day} must exist in REACT_LONG_LESSONS`);
    assert.equal(lesson.parts.length, 5, `Day ${day} must have exactly 5 parts`);
    assert.ok(
      lesson.minutes && lesson.minutes >= 38 && lesson.minutes <= 40,
      `Day ${day} minutes (${lesson.minutes}) must be 38-40`
    );
    assert.ok(lesson.summary.length >= 3, `Day ${day} summary must have at least 3 points`);
    assert.ok(
      lesson.projectStep && lesson.projectStep.steps.length >= 3,
      `Day ${day} must have projectStep with at least 3 steps`
    );

    if (OVERHAULED_BLOCK3_DAYS.has(day)) {
      assert.ok(
        lesson.puzzle && lesson.puzzle.id === `react-basics-day-${day}-puzzle`,
        `Day ${day} must include bespoke puzzle`
      );
    }

    let totalWords = 0;
    lesson.parts.forEach((part, partIdx) => {
      const partWords = Array.isArray(part.say)
        ? part.say.join(' ').split(/\s+/).filter(Boolean).length
        : String(part.say).split(/\s+/).filter(Boolean).length;
      totalWords += partWords;

      assert.ok(
        partWords >= 580,
        `Day ${day} Part ${partIdx + 1} (${part.title}) has ${partWords} words; expected >= 580`
      );
      assert.ok(part.code, `Day ${day} Part ${partIdx + 1} must have code snippet`);
      assert.ok(part.output !== undefined, `Day ${day} Part ${partIdx + 1} must have expected output`);
      assert.equal(
        runLikeSandbox(part.code),
        part.output,
        `Day ${day} Part ${partIdx + 1} code output mismatch`
      );
      assert.ok(
        part.codeNotes && part.codeNotes.length >= 1,
        `Day ${day} Part ${partIdx + 1} must have codeNotes`
      );
      assert.ok(part.tryIt, `Day ${day} Part ${partIdx + 1} must have tryIt`);

      // Socratic 4-option check assertions
      assert.ok(part.check, `Day ${day} Part ${partIdx + 1} must have check object`);
      assert.equal(
        part.check.options.length,
        4,
        `Day ${day} Part ${partIdx + 1} check must have exactly 4 options`
      );
      assert.ok(
        typeof part.check.answer === 'number' && part.check.answer >= 0 && part.check.answer < 4,
        `Day ${day} Part ${partIdx + 1} check.answer must be between 0 and 3`
      );
      assert.ok(
        part.check.why && part.check.why.length >= 20,
        `Day ${day} Part ${partIdx + 1} check.why must be >= 20 chars`
      );
      assert.ok(
        part.check.explanation && part.check.explanation.length >= 20,
        `Day ${day} Part ${partIdx + 1} check.explanation must be >= 20 chars`
      );
      if (OVERHAULED_BLOCK3_DAYS.has(day)) {
        assert.equal(
          part.check.answerIndex,
          part.check.answer,
          `Day ${day} Part ${partIdx + 1} check.answerIndex must match check.answer`
        );
        assert.equal(
          part.check.explanation,
          part.check.why,
          `Day ${day} Part ${partIdx + 1} check.explanation must match check.why`
        );
      }
    });

    assert.ok(
      totalWords >= 2900,
      `Day ${day} total words (${totalWords}) must be >= 2900 words`
    );
  }
});

test('Block 3 (Days 11–15) React Modernization: Gate v2 Visual Envelopes, Schemas & Captions', () => {
  clearDayFileCache();
  assert.ok(
    isCourseVisualsEnabled('react-basics'),
    'react-basics must be enabled in enabledCourses.ts'
  );

  for (let day = 11; day <= 15; day++) {
    const dayFile = loadDayFile('react-basics', day) as any;
    assert.ok(dayFile, `Visual file for react-basics Day ${day} must load successfully`);
    assert.equal(dayFile.schemaVersion, 1, `Day ${day} schemaVersion must be 1`);
    assert.equal(dayFile.prefix, 'react-basics', `Day ${day} prefix must be react-basics`);
    assert.equal(dayFile.day, day, `Day ${day} envelope day must match`);
    assert.equal(dayFile.entries.length, 5, `Day ${day} must have exactly 5 visual entries`);

    const lesson = getLongLesson('react-basics', day)!;
    assert.ok(lesson, `getLongLesson must resolve for Day ${day}`);

    if (OVERHAULED_BLOCK3_DAYS.has(day)) {
      const gate = checkDayFile(dayFile, {
        parts: lesson.parts.map((p) => ({ code: p.code || '', title: p.title }))
      });
      assert.equal(
        gate.passed,
        true,
        `Day ${day} failed Gate v2 checkDayFile:\n${gate.errors.join('\n')}`
      );
    }

    for (let i = 0; i < dayFile.entries.length; i++) {
      const entry = dayFile.entries[i];
      const part = lesson.parts[i];

      assert.equal(entry.partTitle, part.title, `Day ${day} Part ${i + 1} partTitle mismatch`);
      const expectedHash = crypto
        .createHash('sha256')
        .update(part.code || '', 'utf-8')
        .digest('hex');
      assert.equal(
        entry.codeHash,
        expectedHash,
        `Day ${day} Part ${i + 1} codeHash must match sha256 of long lesson code`
      );

      if (OVERHAULED_BLOCK3_DAYS.has(day)) {
        assert.equal(entry.partIndex, i, `Day ${day} entry ${i} partIndex mismatch`);
        const parsedSpec = visualSpecSchema.safeParse(entry.spec);
        assert.equal(
          parsedSpec.success,
          true,
          `Day ${day} Part ${i + 1} visualSpecSchema failed`
        );
        assert.notEqual(
          JSON.stringify(entry.filled),
          JSON.stringify(entry.spec),
          `Day ${day} Part ${i + 1} filled snapshots must not merely clone empty spec`
        );
      }

      const visual = getVisual('react-basics', day, i);
      assert.ok(visual, `getVisual must resolve for Day ${day} Part ${i + 1}`);
      assert.ok(
        [
          'component-tree',
          'wireframe',
          'flow',
          'boxes',
          'compare',
          'states',
          'decision-flow',
          'architecture-map',
          'analogy-scene',
          'sequence',
          'workflow',
          'tree-graph'
        ].includes(visual.template),
        `Day ${day} Part ${i + 1} template "${visual.template}" is invalid`
      );
      assert.ok(
        visual.title && visual.title.length >= 5,
        `Day ${day} Part ${i + 1} visual title must be substantial`
      );
      assert.ok(
        visual.steps.length >= 2 && visual.steps.length <= 5,
        `Day ${day} Part ${i + 1} must have 2-5 synchronized steps`
      );

      if (OVERHAULED_BLOCK3_DAYS.has(day)) {
        assert.equal(
          visual.steps.length,
          4,
          `Day ${day} Part ${i + 1} must have exactly 4 synchronized steps`
        );
        for (let sIdx = 0; sIdx < visual.steps.length; sIdx++) {
          const step = visual.steps[sIdx];
          assert.ok(
            !/\d/.test(step.caption),
            `Day ${day} Part ${i + 1} Step ${sIdx + 1} caption contains digits: "${step.caption}"`
          );
          assert.ok(
            step.caption.endsWith('.'),
            `Day ${day} Part ${i + 1} Step ${sIdx + 1} caption must end with period: "${step.caption}"`
          );
          assert.ok(
            step.caption.length <= 75,
            `Day ${day} Part ${i + 1} Step ${sIdx + 1} caption length (${step.caption.length}) must be <= 75`
          );
        }
      }
    }
  }
});

test('Block 3 (Days 11–15) React Modernization: Course Configs, Titles & Exam Sandbox/Three-Page Tests', async () => {
  for (let day = 11; day <= 15; day++) {
    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day)!;
    const config = REACT_30_DAYS_CONFIGS[day - 1];
    assert.ok(config, `Config for Day ${day} must exist in REACT_30_DAYS_CONFIGS`);
    assert.equal(
      config.title,
      lesson.title,
      `Day ${day} title mismatch between config ("${config.title}") and lesson ("${lesson.title}")`
    );
    assert.ok((config.syllabus || []).length >= 3, `Day ${day} syllabus must have >= 3 points`);

    assert.equal(
      REACT_30_DAYS_QUESTS.some((q) => q.id === `react-basics-assign-day-${day}`),
      false,
      `Day ${day} assignment quest must be omitted`
    );
    const examQuest = REACT_30_DAYS_QUESTS.find((q) => q.id === `react-basics-exam-day-${day}`);
    assert.ok(examQuest, `Day ${day} exam quest must exist`);
    assert.equal(examQuest.category, 'exam', `Day ${day} exam quest must have category 'exam'`);

    if (config.examFormat === 'three-page') {
      assert.ok(config.nonCodingExam, `Day ${day} three-page exam missing nonCodingExam spec`);
      const passGrade = gradeNonCodingExam(`react-basics-exam-day-${day}`, {
        page1Answers: config.nonCodingExam.page1Mcqs.map((q) => q.answerIndex),
        page2Matches: Object.fromEntries(config.nonCodingExam.page2Match.pairs.map((p) => [p.id, p.right])),
        page3Blanks: config.nonCodingExam.page3Blanks.blanks.map((b) => b.answer),
      });
      assert.ok(passGrade.ok && passGrade.passed, `Day ${day} three-page exam reference submission must pass`);
      continue;
    }

    function buildRunnable(starter: string, hint: string): string {
      const lastBrace = starter.lastIndexOf('}');
      const head = starter.substring(0, lastBrace);
      const cleaned = head.replace(/return\s*[^;]*;\s*$/, '');
      return `${cleaned}\n  ${hint}\n}\n`;
    }

    if (config.eStarter && config.eHint && config.eTest) {
      const runExamBody = buildRunnable(config.eStarter, config.eHint);
      if (config.eLanguage === 'tsx') {
        if (OVERHAULED_BLOCK3_DAYS.has(day)) {
          const res = await executeTypeScriptTask(runExamBody, config.eTest, 3000, 'tsx');
          assert.equal(res.allPassed, true, `Day ${day} TSX Exam failed: ${res.error}`);
        }
      } else {
        vm.runInNewContext(`${runExamBody}\n${config.eTest}`, { console });
      }
    }
  }
});
