import test from 'node:test';
import assert from 'node:assert/strict';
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

const OVERHAULED_BLOCK6_DAYS = new Set([26, 27, 28, 29, 30]);

function runLikeSandbox(code: string): string {
  const out: string[] = [];
  const sandbox = {
    console: { log: (...args: unknown[]) => out.push(formatLogArgs(args)) },
    URLSearchParams
  };
  vm.runInNewContext(code, sandbox, { timeout: 2000 });
  return out.join('\n');
}

test('Block 6 (Days 26–30) React Modernization: Invariants, Word Counts & Pedagogical Depth', () => {
  for (let day = 26; day <= 30; day++) {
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

    if (OVERHAULED_BLOCK6_DAYS.has(day)) {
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

      if (part.code && OVERHAULED_BLOCK6_DAYS.has(day)) {
        const actual = runLikeSandbox(part.code);
        const expected = (part.output || '').trim();
        assert.equal(
          actual,
          expected,
          `Day ${day} Part ${partIdx + 1} (${part.title}) output mismatch in runLikeSandbox`
        );
      }

      if (part.check) {
        assert.equal(part.check.options.length, 4, `Day ${day} Part ${partIdx + 1} check must have 4 options`);
        assert.ok(
          part.check.answer >= 0 && part.check.answer <= 3,
          `Day ${day} Part ${partIdx + 1} check answer must be 0..3`
        );
        if (OVERHAULED_BLOCK6_DAYS.has(day)) {
          assert.equal(
            part.check.answerIndex,
            part.check.answer,
            `Day ${day} Part ${partIdx + 1} check answerIndex must match answer`
          );
          assert.ok(
            part.check.question.length <= 90,
            `Day ${day} Part ${partIdx + 1} question length (${part.check.question.length}) must be <= 90`
          );
          assert.equal(
            part.check.explanation,
            part.check.why,
            `Day ${day} Part ${partIdx + 1} explanation must match why`
          );
        }
        assert.ok(
          part.check.why && part.check.why.length >= 20,
          `Day ${day} Part ${partIdx + 1} check why must be >= 20 chars`
        );
        assert.ok(
          part.check.explanation && part.check.explanation.length >= 20,
          `Day ${day} Part ${partIdx + 1} check explanation must be >= 20 chars`
        );
      }
    });

    assert.ok(
      totalWords >= 2900,
      `Day ${day} total words (${totalWords}) must be >= 2900`
    );
  }
});

test('Block 6 (Days 26–30) React Modernization: Visual Envelopes, Schema & Gate v2 Captions', async () => {
  clearDayFileCache();
  assert.equal(isCourseVisualsEnabled('react-basics'), true, 'react-basics course visuals must be enabled');

  for (let day = 26; day <= 30; day++) {
    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day)!;
    const dayFile = loadDayFile('react-basics', day);
    assert.ok(dayFile, `Visual day file for Day ${day} must load successfully`);
    assert.equal(dayFile.schemaVersion, 1, `Day ${day} schemaVersion must be 1`);
    assert.equal(dayFile.prefix, 'react-basics', `Day ${day} prefix must be react-basics`);
    assert.equal(dayFile.day, day, `Day ${day} day number must match`);
    assert.equal(dayFile.entries.length, 5, `Day ${day} must contain exactly 5 visual entries`);

    const gate = checkDayFile(dayFile, lesson);
    assert.equal(gate.passed, true, `Day ${day} Gate v2 failed: ${gate.errors.join('; ')}`);

    for (let i = 0; i < 5; i++) {
      const part = lesson.parts[i];
      const entry = dayFile.entries[i];
      assert.ok(entry, `Visual for Day ${day} Part ${i + 1} must exist`);
      assert.equal(entry.partTitle, part.title, `Day ${day} Part ${i + 1} partTitle mismatch`);

      const expectedHash = crypto.createHash('sha256').update(part.code || '', 'utf8').digest('hex');
      assert.equal(entry.codeHash, expectedHash, `Day ${day} Part ${i + 1} codeHash mismatch`);

      if (OVERHAULED_BLOCK6_DAYS.has(day)) {
        const parsed = visualSpecSchema.safeParse(entry.spec);
        assert.equal(parsed.success, true, `Day ${day} Part ${i + 1} spec failed Zod schema`);
        assert.equal(entry.partIndex, i, `Day ${day} Part ${i + 1} partIndex must be ${i}`);
        assert.notDeepEqual(entry.filled, entry.spec, `Day ${day} Part ${i + 1} filled must not clone spec`);
        const loaded = getVisual('react-basics', day, i, part.title, part.code);
        assert.ok(loaded, `getVisual must resolve Day ${day} Part ${i + 1}`);
      }

      for (let sIdx = 0; sIdx < entry.filled.steps.length; sIdx++) {
        const step = entry.filled.steps[sIdx];
        assert.ok(!/\d/.test(step.caption), `Day ${day} Part ${i + 1} Step ${sIdx + 1} caption has digits: "${step.caption}"`);
        assert.ok(step.caption.endsWith('.'), `Day ${day} Part ${i + 1} Step ${sIdx + 1} caption missing period`);
        assert.ok(step.caption.length <= 75, `Day ${day} Part ${i + 1} Step ${sIdx + 1} caption > 75 chars`);
      }
    }
  }
});

test('Block 6 (Days 26–30) React Modernization: Course Configs, Titles & Exam Sandbox/Three-Page Tests', async () => {
  for (let day = 26; day <= 30; day++) {
    const lesson = REACT_LONG_LESSONS.find((l) => l.day === day)!;
    const config = REACT_30_DAYS_CONFIGS[day - 1];
    assert.ok(config, `Config for Day ${day} must exist in REACT_30_DAYS_CONFIGS`);
    assert.equal(
      config.title,
      lesson.title,
      `Day ${day} title mismatch between config ("${config.title}") and lesson ("${lesson.title}")`
    );
    assert.ok((config.syllabus || []).length >= 3, `Day ${day} syllabus must have >= 3 points`);
    assert.ok(await getLongLesson('react-basics', day), `getLongLesson must resolve Day ${day}`);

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
      const code = buildRunnable(config.eStarter, config.eHint);
      if (config.eLanguage === 'tsx') {
        const res = await executeTypeScriptTask(code, config.eTest, 3000, 'tsx');
        assert.equal(res.allPassed, true, `Day ${day} TSX exam hint failed: ${res.error}`);
      } else {
        vm.runInNewContext(`${code}\n${config.eTest}`, { console });
      }
    }
  }
});
