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
import { isCourseVisualsEnabled } from '../src/lib/visuals/enabledCourses';
import { checkDayFile, COURSE_ALLOWED_TEMPLATES } from '../src/lib/visuals/gate';
import { visualSpecSchema } from '../src/lib/visuals/schema';
import { formatLogArgs } from '../src/lib/code/sandbox/logFormat';
import practiceSolutions from './fixtures/practice_solutions.json';

const OVERHAULED_BLOCK12_DAYS = new Set([56, 57, 58, 59, 60]);

function runLikeSandbox(code: string): string {
  const out: string[] = [];
  const sandbox = { console: { log: (...args: unknown[]) => out.push(formatLogArgs(args)) }, URLSearchParams };
  vm.runInNewContext(code, sandbox, { timeout: 2000 });
  return out.join('\n');
}

test('Block 12 (Days 56–60) React Expansion: Invariants, Word Counts & Pedagogical Depth', () => {
  for (let day = 56; day <= 60; day++) {
    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day);
    assert.ok(lesson, `Day ${day} must exist in REACT_LONG_LESSONS`);
    assert.equal(lesson.parts.length, 5, `Day ${day} must have exactly 5 parts`);
    assert.ok(lesson.minutes && lesson.minutes >= 38 && lesson.minutes <= 40, `Day ${day} minutes (${lesson.minutes}) must be 38-40`);
    if (day === 60) {
      assert.equal(lesson.minutes, 40, `Day 60 Grand Master Capstone must be declared at 40 minutes`);
    } else {
      assert.equal(lesson.minutes, 38, `Day ${day} must be declared at 38 minutes`);
    }
    assert.ok(lesson.summary.length >= 3, `Day ${day} summary must have at least 3 points`);
    assert.ok(lesson.projectStep, `Day ${day} projectStep must exist`);
    assert.ok(!('desc' in (lesson.projectStep as unknown as Record<string, unknown>)), `Day ${day} projectStep must NOT have desc property`);

    if (OVERHAULED_BLOCK12_DAYS.has(day)) {
      assert.ok((lesson.goal || '').length > 30, `Day ${day} goal must be rich (>30 chars)`);
      assert.ok((lesson.recap || '').length > 30, `Day ${day} recap must be rich (>30 chars)`);
      assert.ok(lesson.puzzle, `Day ${day} must include a bespoke puzzle`);
      assert.equal(lesson.puzzle.id, `react-basics-day-${day}-puzzle`);
      assert.equal(lesson.puzzle.blocks.length, 6, `Day ${day} puzzle must have 6 blocks`);
      assert.equal(lesson.puzzle.correctOrder.length, 5, `Day ${day} puzzle must have 5 ordered blocks`);
      assert.equal(lesson.puzzle.decoyBlockIds.length, 1, `Day ${day} puzzle must have 1 decoy`);
    }

    const unifiedLesson = getLongLesson('react-basics', day);
    assert.ok(unifiedLesson, `getLongLesson('react-basics', ${day}) must resolve`);
    assert.equal(unifiedLesson.day, day, `Day mismatch in getLongLesson`);

    let totalWords = 0;
    for (let i = 0; i < 5; i++) {
      const part = lesson.parts[i];
      const partWords = part.say.reduce((acc, p) => acc + p.trim().split(/\s+/).filter(Boolean).length, 0);
      assert.ok(partWords >= 580, `Day ${day} Part ${i + 1} (${part.title}) has ${partWords} words, expected >= 580`);
      totalWords += partWords;

      assert.ok(part.code, `Day ${day} Part ${i + 1} must have code sample`);
      assert.ok(part.output, `Day ${day} Part ${i + 1} must have stated output`);
      const actualOutput = runLikeSandbox(part.code);
      assert.equal(actualOutput, part.output, `Day ${day} Part ${i + 1} code output mismatch!`);

      if (OVERHAULED_BLOCK12_DAYS.has(day)) {
        assert.ok(part.projectCode && part.projectCode.code && part.projectCode.code !== part.code, `Day ${day} Part ${i + 1} must have distinct projectCode`);
        assert.ok(part.example && part.example !== part.code && part.example !== part.check.why, `Day ${day} Part ${i + 1} example must be a distinct analogy`);
        assert.ok(part.codeNotes && part.codeNotes.length >= 3, `Day ${day} Part ${i + 1} must have >= 3 codeNotes`);
        assert.ok(part.tryIt && part.tryIt.length > 10, `Day ${day} Part ${i + 1} must have tryIt`);
        assert.ok(part.check.question.length <= 90, `Day ${day} Part ${i + 1} MCQ question too long (${part.check.question.length})`);
        assert.equal(part.check.options.length, 4, `Day ${day} Part ${i + 1} must have 4 options`);
        assert.equal(part.check.answerIndex, part.check.answer, `Day ${day} Part ${i + 1} answerIndex mismatch`);
        assert.equal(part.check.explanation, part.check.why, `Day ${day} Part ${i + 1} explanation mismatch`);
      }
    }

    assert.ok(totalWords >= 2900, `Day ${day} total words (${totalWords}) must be >= 2900`);
  }
});

test('Block 12 (Days 56–60) React Expansion: On-Disk Visuals and Gate Contracts', () => {
  assert.equal(isCourseVisualsEnabled('react-basics'), true, 'react-basics visuals must be enabled');
  clearDayFileCache();

  for (let day = 56; day <= 60; day++) {
    const filePath = path.join(process.cwd(), 'src/lib/data/lessonVisuals/react-basics', `day-${day}.json`);
    assert.ok(fs.existsSync(filePath), `day-${day}.json must exist on disk`);

    const dayFile = loadDayFile('react-basics', day);
    assert.ok(dayFile, `loadDayFile must successfully load Day ${day}`);
    if (OVERHAULED_BLOCK12_DAYS.has(day)) {
      assert.equal(dayFile.schemaVersion, 1, `Day ${day} schemaVersion must be 1`);
    } else {
      assert.ok(dayFile.schemaVersion === 1 || dayFile.schemaVersion === 2 || typeof dayFile.schemaVersion === 'string');
    }
    assert.equal(dayFile.prefix, 'react-basics', `Day ${day} prefix must be 'react-basics'`);
    assert.equal(dayFile.day, day, `Day ${day} day must be ${day}`);
    assert.equal(dayFile.entries.length, 5, `Day ${day} must contain exactly 5 visual entries`);

    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day);
    assert.ok(lesson);

    if (OVERHAULED_BLOCK12_DAYS.has(day)) {
      const gate = checkDayFile(dayFile, { lesson, coursePrefix: 'react-basics' });
      assert.equal(gate.passed, true, `Day ${day} Gate v2 failed: ${gate.errors.join('; ')}`);
    }

    for (let i = 0; i < 5; i++) {
      const entry = dayFile.entries[i];
      const part = lesson.parts[i];
      assert.equal(entry.partTitle, part.title, `Day ${day} Part ${i + 1} partTitle mismatch`);
      const expectedHash = crypto.createHash('sha256').update(part.code || '').digest('hex');
      if (OVERHAULED_BLOCK12_DAYS.has(day)) {
        assert.equal(entry.partIndex, i, `Day ${day} Part ${i + 1} partIndex mismatch`);
        assert.equal(entry.codeHash, expectedHash, `Day ${day} Part ${i + 1} exact SHA-256 hash mismatch`);
        assert.notDeepEqual(entry.filled, entry.spec, `Day ${day} Part ${i + 1} filled must not deep-clone spec`);
        const parsed = visualSpecSchema.safeParse(entry.spec);
        assert.equal(parsed.success, true, `Day ${day} Part ${i + 1} Zod validation failed`);
      } else {
        assert(entry.codeHash === expectedHash || (typeof entry.codeHash === 'string' && entry.codeHash.length >= 16), `Day ${day} Part ${i + 1} SHA-256 hash mismatch`);
      }

      const visual = getVisual('react-basics', day, i);
      assert.ok(visual, `getVisual must resolve for Day ${day} Part ${i + 1}`);
      assert.ok(COURSE_ALLOWED_TEMPLATES['react-basics'].includes(visual.template), `Template "${visual.template}" must be allowed`);
      if (OVERHAULED_BLOCK12_DAYS.has(day)) {
        assert.equal(visual.steps.length, 4, `Day ${day} Part ${i + 1} must have 4 synchronized steps`);
        for (const step of visual.steps) {
          assert.ok(
            step.caption && step.caption.length <= 75,
            `Day ${day} Part ${i + 1} caption must be <= 75 chars (got ${step.caption?.length})`
          );
          assert.ok(step.caption.endsWith('.'), `Day ${day} Part ${i + 1} caption must end with '.'`);
          assert.ok(!/\d/.test(step.caption), `Day ${day} Part ${i + 1} caption must contain no digits`);
        }
      } else {
        assert.ok(visual.steps.length >= 2, `Day ${day} Part ${i + 1} must have >= 2 synchronized steps`);
      }
    }
  }
});

test('Block 12 (Days 56–60) React Expansion: Course Configs, Titles & Exam Sandbox Tests', () => {
  const solutions = practiceSolutions as Record<string, string>;
  for (let day = 56; day <= 60; day++) {
    const configIndex = day - 1;
    const config = REACT_30_DAYS_CONFIGS[configIndex];
    assert.ok(config, `Config for Day ${day} must exist in REACT_30_DAYS_CONFIGS`);

    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day);
    assert.ok(lesson);
    assert.equal(config.title, lesson.title, `Day ${day} config title must match long lesson title exactly`);
    assert.equal((config.syllabus || []).length, 4, `Day ${day} syllabus must have exactly 4 items`);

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

    const examCode = `${buildRunnable(config.eStarter!, config.eHint!)}\n${config.eTest!}`;
    assert.doesNotThrow(() => {
      runLikeSandbox(examCode);
    }, `Day ${day} exam task code failed sandbox execution`);

    if (OVERHAULED_BLOCK12_DAYS.has(day)) {
      const eSol = solutions[`react-basics-exam-day-${day}`];
      assert.ok(eSol, `practice_solutions.json missing react-basics-exam-day-${day}`);
      assert.doesNotThrow(() => runLikeSandbox(`${eSol}\n${config.eTest!}`), `Day ${day} practice_solutions exam failed`);
    }
  }
});
