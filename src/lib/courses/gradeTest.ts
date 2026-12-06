import { getTestQuestions, parseTestQuestId } from '@/lib/data/courseTests';
import type { NonCodingExamSpec } from '@/lib/data/coursesData';
import { getAuthoritativeQuest } from '@/lib/quests/questRegistry';

/** Share of correct answers needed to pass a course test (the quiz screen says 70%). */
export const TEST_PASS_PERCENT = 70;

export type TestGrade =
  | { ok: true; correct: number; total: number; percent: number; passed: boolean }
  | { ok: false; error: 'NOT_A_TEST' | 'NO_QUESTIONS' | 'BAD_ANSWERS' };

export interface NonCodingExamSubmission {
  page1Answers: Array<number | null>;
  page2Matches: Record<string, string>;
  page3Blanks: string[];
}

export interface NonCodingExamPageFeedback {
  page1: {
    correct: number;
    total: number;
    items: Array<{
      index: number;
      correct: boolean;
      selectedIndex: number | null;
      explanation: string;
    }>;
  };
  page2: {
    correct: number;
    total: number;
    items: Array<{
      id: string;
      left: string;
      selectedRight: string;
      correct: boolean;
      explanation: string;
    }>;
  };
  page3: {
    correct: number;
    total: number;
    items: Array<{
      id: string;
      submitted: string;
      correct: boolean;
      explanation: string;
    }>;
  };
}

export type NonCodingExamGrade =
  | {
      ok: true;
      correct: number;
      total: number;
      percent: number;
      passed: boolean;
      passPercent: number;
      pages: NonCodingExamPageFeedback;
    }
  | {
      ok: false;
      error: 'NOT_A_NONCODING_EXAM' | 'NO_EXAM_SPEC' | 'BAD_SUBMISSION';
    };

function normalizeBlankAnswer(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * Pure grading helper for a three-page non-coding exam specification.
 * Validates submission structure strictly and grades Page 1 (MCQs),
 * Page 2 (Match-the-Following), and Page 3 (Fill-in-the-Blanks) against 70% pass mark.
 */
export function evaluateNonCodingExam(spec: NonCodingExamSpec, submission: unknown): NonCodingExamGrade {
  const mcqs = Array.isArray(spec?.page1Mcqs) ? spec.page1Mcqs : [];
  const pairs = Array.isArray(spec?.page2Match?.pairs) ? spec.page2Match.pairs : [];
  const blanks = Array.isArray(spec?.page3Blanks?.blanks) ? spec.page3Blanks.blanks : [];

  if (mcqs.length === 0 && pairs.length === 0 && blanks.length === 0) {
    return { ok: false, error: 'NO_EXAM_SPEC' };
  }

  if (typeof submission !== 'object' || submission === null || Array.isArray(submission)) {
    return { ok: false, error: 'BAD_SUBMISSION' };
  }

  const raw = submission as Record<string, unknown>;
  const page1Answers = raw.page1Answers;
  const page2Matches = raw.page2Matches;
  const page3Blanks = raw.page3Blanks;

  if (!Array.isArray(page1Answers) || page1Answers.length !== mcqs.length) {
    return { ok: false, error: 'BAD_SUBMISSION' };
  }
  for (let i = 0; i < mcqs.length; i++) {
    const ans = page1Answers[i];
    const optLen = Array.isArray(mcqs[i]?.options) ? mcqs[i].options.length : 0;
    if (ans !== null && (typeof ans !== 'number' || !Number.isInteger(ans) || ans < 0 || ans >= optLen)) {
      return { ok: false, error: 'BAD_SUBMISSION' };
    }
  }

  if (typeof page2Matches !== 'object' || page2Matches === null || Array.isArray(page2Matches)) {
    return { ok: false, error: 'BAD_SUBMISSION' };
  }
  for (const val of Object.values(page2Matches as Record<string, unknown>)) {
    if (typeof val !== 'string') {
      return { ok: false, error: 'BAD_SUBMISSION' };
    }
  }

  if (!Array.isArray(page3Blanks) || page3Blanks.length !== blanks.length) {
    return { ok: false, error: 'BAD_SUBMISSION' };
  }
  if (!page3Blanks.every((b) => typeof b === 'string')) {
    return { ok: false, error: 'BAD_SUBMISSION' };
  }

  const matchesRecord = page2Matches as Record<string, string>;

  const page1Items = mcqs.map((q, idx) => {
    const selectedIndex = page1Answers[idx] as number | null;
    const isCorrect = selectedIndex !== null && selectedIndex === q.answerIndex;
    return {
      index: idx,
      correct: isCorrect,
      selectedIndex,
      explanation: q.why || q.explanation || '',
    };
  });

  const page2Items = pairs.map((pair) => {
    const selectedRight =
      typeof matchesRecord[pair.id] === 'string'
        ? matchesRecord[pair.id]
        : typeof matchesRecord[pair.left] === 'string'
          ? matchesRecord[pair.left]
          : '';
    const isCorrect =
      selectedRight.trim().length > 0 &&
      normalizeBlankAnswer(selectedRight) === normalizeBlankAnswer(pair.right);
    return {
      id: pair.id,
      left: pair.left,
      selectedRight,
      correct: isCorrect,
      explanation:
        pair.explanation ||
        (isCorrect ? 'Matched correctly.' : `Review what "${pair.left}" maps to.`),
    };
  });

  const page3Items = blanks.map((blank, idx) => {
    const submitted = page3Blanks[idx] as string;
    const accepted = [blank.answer, ...(blank.acceptedAnswers || [])]
      .map(normalizeBlankAnswer)
      .filter(Boolean);
    const isCorrect =
      submitted.trim().length > 0 && accepted.includes(normalizeBlankAnswer(submitted));
    return {
      id: blank.id,
      submitted,
      correct: isCorrect,
      explanation:
        blank.explanation ||
        (isCorrect ? 'Correct.' : 'Review the core concept behind this blank.'),
    };
  });

  const p1Correct = page1Items.filter((i) => i.correct).length;
  const p2Correct = page2Items.filter((i) => i.correct).length;
  const p3Correct = page3Items.filter((i) => i.correct).length;
  const total = mcqs.length + pairs.length + blanks.length;
  const correct = p1Correct + p2Correct + p3Correct;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const needed = Math.ceil(total * (TEST_PASS_PERCENT / 100));
  const passed = total > 0 && correct >= needed;

  return {
    ok: true,
    correct,
    total,
    percent,
    passed,
    passPercent: TEST_PASS_PERCENT,
    pages: {
      page1: { correct: p1Correct, total: mcqs.length, items: page1Items },
      page2: { correct: p2Correct, total: pairs.length, items: page2Items },
      page3: { correct: p3Correct, total: blanks.length, items: page3Items },
    },
  };
}

/**
 * Authoritative server grading for a three-page non-coding exam quest.
 */
export function gradeNonCodingExam(questId: string, submission: unknown): NonCodingExamGrade {
  const quest = getAuthoritativeQuest(questId);
  if (!quest || quest.examFormat !== 'three-page' || !quest.nonCodingExam) {
    return { ok: false, error: 'NOT_A_NONCODING_EXAM' };
  }
  return evaluateNonCodingExam(quest.nonCodingExam, submission);
}

/**
 * Marks a course test (`${prefix}-test-days-${start}-${end}`) from the chosen option indexes, using
 * the same questions the quiz screen shows. Runs on the server, so the result does not depend on
 * what the browser reports.
 */
export function gradeCourseTest(questId: string, answers: unknown): TestGrade {
  const test = parseTestQuestId(questId);
  if (!test) return { ok: false, error: 'NOT_A_TEST' };
  const questions = getTestQuestions(test.prefix, test.start, test.end);
  if (questions.length === 0) return { ok: false, error: 'NO_QUESTIONS' };
  if (!Array.isArray(answers) || answers.length !== questions.length) return { ok: false, error: 'BAD_ANSWERS' };
  if (!answers.every((a) => a === null || (Number.isInteger(a) && a >= 0 && a < 10))) {
    return { ok: false, error: 'BAD_ANSWERS' };
  }
  const correct = questions.filter((q, i) => answers[i] === q.answerIndex).length;
  const percent = Math.round((correct / questions.length) * 100);
  return { ok: true, correct, total: questions.length, percent, passed: (correct / questions.length) * 100 >= TEST_PASS_PERCENT };
}

/** Quests that /api/quest/complete only records with a server pass receipt. */
export function questNeedsPassReceipt(questId: string): boolean {
  if (parseTestQuestId(questId) !== null) return true;
  const quest = getAuthoritativeQuest(questId);
  return Boolean(quest && quest.examFormat === 'three-page');
}
