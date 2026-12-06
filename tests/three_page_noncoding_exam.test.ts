import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { COURSES_REGISTRY } from '../src/lib/data/coursesData';
import { COURSES_CATALOG } from '../src/lib/data/coursesCatalog';
import { getAuthoritativeQuest, isAuthoritativeExam } from '../src/lib/quests/questRegistry';
import { gradeNonCodingExam, questNeedsPassReceipt } from '../src/lib/courses/gradeTest';
import { verifyPassReceipt } from '../src/lib/server/passReceipt';
import { POST as gradeNonCodingExamRoute } from '../src/app/api/quests/grade-noncoding-exam/route';
import { ThreePageNonCodingExam } from '../src/components/quests/workspace/ThreePageNonCodingExam';

test('Course parity and registry: course-react-web has durationWeeks 12, 60 exams, 0 assignments, and forwards three-page spec', () => {
  const reg = COURSES_REGISTRY.find((c) => c.id === 'course-react-web')!;
  const cat = COURSES_CATALOG.find((c) => c.id === 'course-react-web')!;
  assert.equal(reg.durationWeeks, 12);
  assert.equal(cat.durationWeeks, 12);

  assert.equal(reg.quests.filter((q) => /-assign-day-\d+$/.test(q.id)).length, 0);
  assert.equal(reg.quests.filter((q) => /-exam-day-\d+$/.test(q.id)).length, 60);
  assert.equal(reg.quests.length, 132);

  const authD1 = getAuthoritativeQuest('react-basics-exam-day-1');
  const authD2 = getAuthoritativeQuest('react-basics-exam-day-2');
  const authD3 = getAuthoritativeQuest('react-basics-exam-day-3');
  assert.ok(authD1 && authD1.examFormat === 'three-page' && authD1.nonCodingExam);
  assert.ok(authD2 && authD2.examFormat === 'three-page' && authD2.nonCodingExam);
  assert.ok(authD3 && authD3.examFormat === 'coding');

  assert.equal(isAuthoritativeExam('react-basics-exam-day-1'), true);
  assert.equal(isAuthoritativeExam('react-basics-exam-day-3'), true);
  assert.equal(isAuthoritativeExam('react-basics-test-days-1-5'), true);
  assert.equal(questNeedsPassReceipt('react-basics-exam-day-1'), true);
  assert.equal(questNeedsPassReceipt('react-basics-exam-day-2'), true);
  assert.equal(questNeedsPassReceipt('react-basics-exam-day-3'), false);
});

test('ThreePageNonCodingExam SSR renders Page 1 (3 MCQs), Page 2 (Match), and Page 3 (Blanks + Word Bank)', () => {
  const quest = getAuthoritativeQuest('react-basics-exam-day-2')!;
  const spec = quest.nonCodingExam!;

  const htmlP1 = renderToStaticMarkup(
    React.createElement(ThreePageNonCodingExam, {
      questId: quest.id,
      spec,
      title: quest.title,
      initialPage: 1,
    })
  );
  assert.ok(htmlP1.includes('data-testid="three-page-noncoding-exam"'));
  assert.ok(htmlP1.includes('Page 1 of 3'));
  assert.ok(htmlP1.includes('data-testid="exam-page-1"'));
  assert.ok(htmlP1.includes('data-testid="mcq-card-0"'));
  assert.ok(htmlP1.includes('data-testid="mcq-card-2"'));
  assert.ok(htmlP1.includes('data-testid="btn-exam-next"'));

  const htmlP2 = renderToStaticMarkup(
    React.createElement(ThreePageNonCodingExam, {
      questId: quest.id,
      spec,
      title: quest.title,
      initialPage: 2,
    })
  );
  assert.ok(htmlP2.includes('Page 2 of 3'));
  assert.ok(htmlP2.includes('data-testid="exam-page-2"'));
  for (const pair of spec.page2Match.pairs) {
    assert.ok(htmlP2.includes(`data-testid="match-left-${pair.id}"`));
    assert.ok(htmlP2.includes(`data-testid="match-select-${pair.id}"`));
  }

  const htmlP3 = renderToStaticMarkup(
    React.createElement(ThreePageNonCodingExam, {
      questId: quest.id,
      spec,
      title: quest.title,
      initialPage: 3,
    })
  );
  assert.ok(htmlP3.includes('Page 3 of 3'));
  assert.ok(htmlP3.includes('data-testid="exam-page-3"'));
  assert.ok(htmlP3.includes('data-testid="exam-word-bank"'));
  assert.ok(htmlP3.includes('data-testid="blank-input-0"'));
  assert.ok(htmlP3.includes('data-testid="btn-exam-submit"'));
});

test('gradeNonCodingExam enforces 70% threshold, normalized blanks, and rejects invalid quests/submissions', () => {
  const quest = getAuthoritativeQuest('react-basics-exam-day-2')!;
  const spec = quest.nonCodingExam!;
  const mcqs = spec.page1Mcqs;
  const pairs = spec.page2Match.pairs;
  const blanks = spec.page3Blanks.blanks;
  const total = mcqs.length + pairs.length + blanks.length;
  const needed = Math.ceil(total * 0.7);

  // Full pass with mixed case and whitespace on blanks
  const fullPass = gradeNonCodingExam(quest.id, {
    page1Answers: mcqs.map((q) => q.answerIndex),
    page2Matches: Object.fromEntries(pairs.map((p) => [p.id, p.right])),
    page3Blanks: blanks.map((b) => `  ${b.answer.toLowerCase()}  `),
  });
  assert.equal(fullPass.ok, true);
  if (fullPass.ok) {
    assert.equal(fullPass.passed, true);
    assert.equal(fullPass.correct, total);
    assert.equal(fullPass.total, total);
    assert.equal(fullPass.percent, 100);
    assert.equal(fullPass.pages.page1.correct, mcqs.length);
    assert.equal(fullPass.pages.page2.correct, pairs.length);
    assert.equal(fullPass.pages.page3.correct, blanks.length);
  }

  // Exact threshold vs 1 below threshold
  const buildPartial = (targetCorrect: number) => {
    let remaining = targetCorrect;
    const page1Answers = mcqs.map((q) => {
      if (remaining > 0) {
        remaining--;
        return q.answerIndex;
      }
      return (q.answerIndex + 1) % q.options.length;
    });
    const page2Matches = Object.fromEntries(
      pairs.map((p) => {
        if (remaining > 0) {
          remaining--;
          return [p.id, p.right];
        }
        return [p.id, 'incorrect match'];
      })
    );
    const page3Blanks = blanks.map((b) => {
      if (remaining > 0) {
        remaining--;
        return b.answer;
      }
      return 'wrong';
    });
    return { page1Answers, page2Matches, page3Blanks };
  };

  const atPass = gradeNonCodingExam(quest.id, buildPartial(needed));
  assert.ok(atPass.ok && atPass.passed, `${needed}/${total} must pass`);

  const belowPass = gradeNonCodingExam(quest.id, buildPartial(needed - 1));
  assert.ok(belowPass.ok && !belowPass.passed, `${needed - 1}/${total} must fail`);

  // Invalid quest / submission rejection
  assert.deepEqual(gradeNonCodingExam('react-basics-exam-day-3', buildPartial(total)), {
    ok: false,
    error: 'NOT_A_NONCODING_EXAM',
  });
  assert.deepEqual(gradeNonCodingExam(quest.id, { page1Answers: [0], page2Matches: {}, page3Blanks: [] }), {
    ok: false,
    error: 'BAD_SUBMISSION',
  });
  assert.deepEqual(
    gradeNonCodingExam(quest.id, {
      page1Answers: [0, 1, 99],
      page2Matches: {},
      page3Blanks: blanks.map((b) => b.answer),
    }),
    { ok: false, error: 'BAD_SUBMISSION' }
  );
});

test('POST /api/quests/grade-noncoding-exam requires auth, issues valid passReceipt on pass, and null on fail', async () => {
  const prevBypass = process.env.ALLOW_DEV_AUTH_BYPASS;
  const prevSecret = process.env.NEXTAUTH_SECRET;
  process.env.ALLOW_DEV_AUTH_BYPASS = 'true';
  process.env.NEXTAUTH_SECRET = 'test-secret-for-noncoding-exam';

  try {
    const quest = getAuthoritativeQuest('react-basics-exam-day-1')!;
    const spec = quest.nonCodingExam!;

    // 1. Unauthenticated request returns 401
    const unauthRes = await gradeNonCodingExamRoute(
      new Request('http://localhost/api/quests/grade-noncoding-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questId: quest.id,
          page1Answers: spec.page1Mcqs.map((q) => q.answerIndex),
          page2Matches: Object.fromEntries(spec.page2Match.pairs.map((p) => [p.id, p.right])),
          page3Blanks: spec.page3Blanks.blanks.map((b) => b.answer),
        }),
      })
    );
    assert.equal(unauthRes.status, 401);

    // 2. Passing submission returns signed passReceipt bound to user & questId
    const passRes = await gradeNonCodingExamRoute(
      new Request('http://localhost/api/quests/grade-noncoding-exam', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer test-token-student_42',
        },
        body: JSON.stringify({
          questId: quest.id,
          page1Answers: spec.page1Mcqs.map((q) => q.answerIndex),
          page2Matches: Object.fromEntries(spec.page2Match.pairs.map((p) => [p.id, p.right])),
          page3Blanks: spec.page3Blanks.blanks.map((b) => b.answer),
        }),
      })
    );
    assert.equal(passRes.status, 200);
    const passJson = (await passRes.json()) as any;
    assert.equal(passJson.ok, true);
    assert.equal(passJson.passed, true);
    assert.ok(typeof passJson.receipt === 'string' && passJson.receipt.length > 20);
    assert.equal(
      verifyPassReceipt(passJson.receipt, 'student_42', quest.id, Date.now(), 'test-secret-for-noncoding-exam'),
      true
    );
    assert.equal(
      verifyPassReceipt(passJson.receipt, 'other_student', quest.id, Date.now(), 'test-secret-for-noncoding-exam'),
      false
    );

    // 3. Failing submission returns passed: false and receipt: null
    const failRes = await gradeNonCodingExamRoute(
      new Request('http://localhost/api/quests/grade-noncoding-exam', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer test-token-student_42',
        },
        body: JSON.stringify({
          questId: quest.id,
          page1Answers: spec.page1Mcqs.map((q) => (q.answerIndex + 1) % q.options.length),
          page2Matches: Object.fromEntries(spec.page2Match.pairs.map((p) => [p.id, 'wrong'])),
          page3Blanks: spec.page3Blanks.blanks.map(() => 'wrong'),
        }),
      })
    );
    assert.equal(failRes.status, 200);
    const failJson = (await failRes.json()) as any;
    assert.equal(failJson.ok, true);
    assert.equal(failJson.passed, false);
    assert.equal(failJson.receipt, null);
  } finally {
    if (prevBypass === undefined) delete process.env.ALLOW_DEV_AUTH_BYPASS;
    else process.env.ALLOW_DEV_AUTH_BYPASS = prevBypass;
    if (prevSecret === undefined) delete process.env.NEXTAUTH_SECRET;
    else process.env.NEXTAUTH_SECRET = prevSecret;
  }
});
