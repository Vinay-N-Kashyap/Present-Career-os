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

const OVERHAULED_BLOCK8_DAYS = new Set([36, 37, 38, 39, 40]);

function runLikeSandbox(code: string): string {
  const out: string[] = [];
  const sandbox = { console: { log: (...args: unknown[]) => out.push(formatLogArgs(args)) }, URLSearchParams };
  vm.runInNewContext(code, sandbox, { timeout: 2000 });
  return out.join('\n');
}

test('Block 8 (Days 36–40) React Expansion: Invariants, Word Counts & Pedagogical Depth', () => {
  for (let day = 36; day <= 40; day++) {
    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day);
    assert.ok(lesson, `Day ${day} must exist in REACT_LONG_LESSONS`);
    assert.equal(lesson.parts.length, 5, `Day ${day} must have exactly 5 parts`);
    assert.ok(lesson.minutes && lesson.minutes >= 38 && lesson.minutes <= 40, `Day ${day} minutes (${lesson.minutes}) must be 38-40`);
    assert.ok(lesson.summary.length >= 3, `Day ${day} summary must have at least 3 points`);
    assert.ok(lesson.projectStep && lesson.projectStep.steps.length >= 3, `Day ${day} must have projectStep with at least 3 steps`);

    if (OVERHAULED_BLOCK8_DAYS.has(day)) {
      assert.ok(lesson.goal && lesson.goal.length > 30, `Day ${day} must have non-empty goal`);
      assert.ok(lesson.recap && lesson.recap.length > 30, `Day ${day} must have non-empty recap`);
      assert.ok(lesson.puzzle && lesson.puzzle.id === `react-basics-day-${day}-puzzle`, `Day ${day} must have bespoke puzzle`);
      assert.equal(lesson.puzzle.blocks.length, 6, `Day ${day} puzzle must have 6 blocks`);
      assert.equal(lesson.puzzle.correctOrder.length, 5, `Day ${day} puzzle must have 5 ordered blocks`);
      assert.equal(lesson.puzzle.decoyBlockIds.length, 1, `Day ${day} puzzle must have 1 decoy`);
    }

    let totalWords = 0;
    lesson.parts.forEach((part, partIdx) => {
      const partWords = Array.isArray(part.say) ? part.say.join(' ').split(/\s+/).filter(Boolean).length : String(part.say).split(/\s+/).filter(Boolean).length;
      totalWords += partWords;
      assert.ok(partWords >= 580, `Day ${day} Part ${partIdx + 1} (${part.title}) has ${partWords} words; expected >= 580`);
      assert.ok(part.code, `Day ${day} Part ${partIdx + 1} must have code snippet`);
      assert.ok(part.output !== undefined, `Day ${day} Part ${partIdx + 1} must have expected output`);
      if (OVERHAULED_BLOCK8_DAYS.has(day)) {
        assert.equal(runLikeSandbox(part.code), part.output, `Day ${day} Part ${partIdx + 1} code output mismatch`);
        assert.ok(part.projectCode && part.projectCode.code && part.projectCode.code !== part.code, `Day ${day} Part ${partIdx + 1} projectCode`);
        assert.ok(part.example && part.example !== part.code && part.example !== part.check.why, `Day ${day} Part ${partIdx + 1} distinct analogy example`);
        assert.ok(part.codeNotes && part.codeNotes.length >= 3, `Day ${day} Part ${partIdx + 1} must have >= 3 codeNotes`);
        assert.ok(part.check.question.length <= 90, `Day ${day} Part ${partIdx + 1} MCQ question > 90 chars`);
        assert.equal(part.check.answerIndex, part.check.answer, `Day ${day} Part ${partIdx + 1} answerIndex === answer`);
        assert.equal(part.check.explanation, part.check.why, `Day ${day} Part ${partIdx + 1} explanation === why`);
      } else {
        assert.ok(part.codeNotes && part.codeNotes.length >= 1, `Day ${day} Part ${partIdx + 1} must have codeNotes`);
      }
      assert.ok(part.tryIt, `Day ${day} Part ${partIdx + 1} must have tryIt`);
      assert.ok(part.check && part.check.options.length >= 2, `Day ${day} Part ${partIdx + 1} check must have >= 2 options`);
      assert.ok(part.check.answer !== undefined && part.check.answer >= 0 && part.check.answer < part.check.options.length, `Day ${day} Part ${partIdx + 1} valid answer index`);
      assert.ok(part.check.why, `Day ${day} Part ${partIdx + 1} check must have why explanation`);
    });

    assert.ok(totalWords >= 2900, `Day ${day} total words (${totalWords}) must be >= 2900`);
  }
});

test('Block 8 (Days 36–40) React Expansion: On-Disk Visuals and Gate Contracts', () => {
  clearDayFileCache();
  assert.equal(isCourseVisualsEnabled('react-basics'), true, 'react-basics must be enabled in enabledCourses');

  for (let day = 36; day <= 40; day++) {
    const dayPadded = String(day).padStart(2, '0');
    const filePath = path.resolve(process.cwd(), `src/lib/data/lessonVisuals/react-basics/day-${dayPadded}.json`);
    assert.ok(fs.existsSync(filePath), `Visual file must exist on disk: ${filePath}`);

    const dayFile = loadDayFile('react-basics', day);
    assert.ok(dayFile, `loadDayFile must return parsed visual file for Day ${day}`);
    if (OVERHAULED_BLOCK8_DAYS.has(day)) {
      assert.equal(dayFile.schemaVersion, 1);
    } else {
      assert.ok(dayFile.schemaVersion === 1 || typeof dayFile.schemaVersion === 'string');
    }
    assert.equal(dayFile.prefix, 'react-basics');
    assert.equal(dayFile.day, day);
    assert.equal(dayFile.entries.length, 5, `Day ${day} visual must have 5 entries`);

    const lesson = getLongLesson('react-basics', day);
    assert.ok(lesson, `getLongLesson must resolve for Day ${day}`);

    if (OVERHAULED_BLOCK8_DAYS.has(day)) {
      const gate = checkDayFile(dayFile, lesson, 'react-basics');
      assert.equal(gate.passed, true, `Day ${day} Gate v2 failed: ${gate.errors.join('; ')}`);
    }

    for (let i = 0; i < 5; i++) {
      const entry = dayFile.entries[i];
      const part = lesson.parts[i];
      assert.equal(entry.partTitle, part.title, `Day ${day} Part ${i + 1} partTitle mismatch`);
      const expectedHash = crypto.createHash('sha256').update(part.code || '').digest('hex');
      if (OVERHAULED_BLOCK8_DAYS.has(day)) {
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
      if (OVERHAULED_BLOCK8_DAYS.has(day)) {
        assert.equal(visual.steps.length, 4, `Day ${day} Part ${i + 1} must have 4 synchronized steps`);
        visual.steps.forEach((step, sIdx) => {
          assert.equal(/\d/.test(step.caption), false, `Day ${day} Part ${i + 1} Step ${sIdx} caption must avoid digits: "${step.caption}"`);
          assert.ok(step.caption.endsWith('.'), `Day ${day} Part ${i + 1} Step ${sIdx} caption must end with period`);
          assert.ok(step.caption.length <= 75, `Day ${day} Part ${i + 1} Step ${sIdx} caption length ${step.caption.length} > 75`);
        });
      } else {
        assert.ok(visual.steps.length >= 2, `Day ${day} Part ${i + 1} must have >= 2 synchronized steps`);
      }
    }
  }
});

test('Block 8 (Days 36–40) React Expansion: Course Configs, Titles & Exam Sandbox Tests', () => {
  const solutions = practiceSolutions as Record<string, string>;
  for (let day = 36; day <= 40; day++) {
    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day)!;
    const config = REACT_30_DAYS_CONFIGS[day - 1];
    assert.ok(config, `Config for Day ${day} must exist in REACT_30_DAYS_CONFIGS`);
    assert.equal(config.title, lesson.title, `Day ${day} title mismatch between config and lesson`);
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

    const runExam = `${buildRunnable(config.eStarter!, config.eHint!)}\n${config.eTest!}`;
    vm.runInNewContext(runExam, { console });

    if (OVERHAULED_BLOCK8_DAYS.has(day)) {
      const examSol = solutions[`react-basics-exam-day-${day}`];
      assert.ok(examSol, `Missing practice_solutions.json for react-basics-exam-day-${day}`);
      vm.runInNewContext(`${examSol}\n${config.eTest!}`, { console });
    }
  }
});
