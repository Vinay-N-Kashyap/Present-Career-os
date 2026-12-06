import { NextResponse } from 'next/server';
import { requireUserFromRequest } from '@/lib/server/requireAuth';
import { gradeNonCodingExam } from '@/lib/courses/gradeTest';
import { signPassReceipt } from '@/lib/server/passReceipt';

/**
 * POST /api/quests/grade-noncoding-exam
 * Authoritatively grades a three-page non-coding exam on the server and returns
 * itemized page feedback plus a signed passReceipt on pass (>= 70%).
 */
export async function POST(req: Request) {
  const gated = await requireUserFromRequest(req);
  if (gated.error) return gated.error;

  const body = (await req.json().catch(() => ({}))) as {
    questId?: unknown;
    submission?: unknown;
    page1Answers?: unknown;
    page2Matches?: unknown;
    page3Blanks?: unknown;
  };
  const questId = typeof body.questId === 'string' ? body.questId.trim() : '';
  const submission = body.submission ?? {
    page1Answers: body.page1Answers,
    page2Matches: body.page2Matches,
    page3Blanks: body.page3Blanks,
  };

  const grade = gradeNonCodingExam(questId, submission);
  if (!grade.ok) {
    const message =
      grade.error === 'BAD_SUBMISSION'
        ? 'Complete all questions across Pages 1 to 3 before submitting.'
        : 'This quest is not a three-page non-coding exam.';
    return NextResponse.json({ ok: false, error: grade.error, message }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    passed: grade.passed,
    correct: grade.correct,
    total: grade.total,
    percent: grade.percent,
    passPercent: grade.passPercent,
    pages: grade.pages,
    receipt: grade.passed ? signPassReceipt(gated.user.id, questId) : null,
  });
}
