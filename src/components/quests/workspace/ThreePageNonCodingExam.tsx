'use client';

import React, { useMemo, useState } from 'react';
import type { NonCodingExamSpec } from '@/lib/data/coursesData';
import { api, ApiError } from '@/lib/api/client';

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

export interface NonCodingExamResultSummary {
  passed: boolean;
  correct: number;
  total: number;
  percent: number;
  passPercent: number;
  pages: NonCodingExamPageFeedback;
  mode: 'server' | 'demo';
}

export interface ThreePageNonCodingExamProps {
  questId: string;
  spec: NonCodingExamSpec;
  title?: string;
  isCompleted?: boolean;
  examTimedOut?: boolean;
  isDemoMode?: boolean;
  initialPage?: 1 | 2 | 3;
  onExamPassed?: (
    receipt: string | null,
    result?: { correct: number; total: number; percent: number }
  ) => void;
}

function normalizeBlank(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').toLowerCase();
}

function seededShuffle<T>(items: T[], seedText: string): T[] {
  let seed = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    seed ^= seedText.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const j = Math.abs(seed) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  // Avoid exact identity alignment when length >= 2 so the match board always requires reasoning.
  if (copy.length >= 2 && copy.every((item, idx) => item === items[idx])) {
    const first = copy.shift()!;
    copy.push(first);
  }
  return copy;
}

function evaluateLocally(
  spec: NonCodingExamSpec,
  page1Answers: Array<number | null>,
  page2Matches: Record<string, string>,
  page3Blanks: string[]
): NonCodingExamResultSummary {
  const mcqs = spec.page1Mcqs || [];
  const pairs = spec.page2Match?.pairs || [];
  const blanks = spec.page3Blanks?.blanks || [];

  const page1Items = mcqs.map((q, index) => {
    const selectedIndex = page1Answers[index] ?? null;
    const correct = selectedIndex !== null && selectedIndex === q.answerIndex;
    return {
      index,
      correct,
      selectedIndex,
      explanation: q.why || q.explanation || '',
    };
  });

  const page2Items = pairs.map((pair) => {
    const selectedRight = page2Matches[pair.id] ?? page2Matches[pair.left] ?? '';
    const correct =
      selectedRight.trim().length > 0 &&
      normalizeBlank(selectedRight) === normalizeBlank(pair.right);
    return {
      id: pair.id,
      left: pair.left,
      selectedRight,
      correct,
      explanation:
        pair.explanation ||
        (correct ? 'Matched correctly.' : `Review what "${pair.left}" maps to.`),
    };
  });

  const page3Items = blanks.map((blank, idx) => {
    const submitted = page3Blanks[idx] ?? '';
    const accepted = [blank.answer, ...(blank.acceptedAnswers || [])]
      .map(normalizeBlank)
      .filter(Boolean);
    const correct =
      submitted.trim().length > 0 && accepted.includes(normalizeBlank(submitted));
    return {
      id: blank.id,
      submitted,
      correct,
      explanation:
        blank.explanation ||
        (correct ? 'Correct.' : 'Review the concept behind this statement.'),
    };
  });

  const p1 = page1Items.filter((i) => i.correct).length;
  const p2 = page2Items.filter((i) => i.correct).length;
  const p3 = page3Items.filter((i) => i.correct).length;
  const total = mcqs.length + pairs.length + blanks.length;
  const correct = p1 + p2 + p3;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const passed = total > 0 && correct >= Math.ceil(total * 0.7);

  return {
    passed,
    correct,
    total,
    percent,
    passPercent: 70,
    mode: 'demo',
    pages: {
      page1: { correct: p1, total: mcqs.length, items: page1Items },
      page2: { correct: p2, total: pairs.length, items: page2Items },
      page3: { correct: p3, total: blanks.length, items: page3Items },
    },
  };
}

function hasBrowserAuthToken(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (localStorage.getItem('pinit_vault_jwt')) return true;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      if (k.startsWith('sb-') && k.endsWith('-auth-token')) {
        return Boolean(localStorage.getItem(k));
      }
    }
  } catch {
    return false;
  }
  return false;
}

export function ThreePageNonCodingExam({
  questId,
  spec,
  title,
  isCompleted = false,
  examTimedOut = false,
  isDemoMode,
  initialPage = 1,
  onExamPassed,
}: ThreePageNonCodingExamProps) {
  const mcqs = spec.page1Mcqs || [];
  const pairs = spec.page2Match?.pairs || [];
  const blanks = spec.page3Blanks?.blanks || [];
  const wordBank = spec.page3Blanks?.wordBank || [];

  const [currentPage, setCurrentPage] = useState<1 | 2 | 3>(initialPage);
  const [page1Answers, setPage1Answers] = useState<Array<number | null>>(() =>
    mcqs.map(() => null)
  );
  const [page2Matches, setPage2Matches] = useState<Record<string, string>>({});
  const [activeLeftId, setActiveLeftId] = useState<string | null>(() => pairs[0]?.id ?? null);
  const [page3Blanks, setPage3Blanks] = useState<string[]>(() => blanks.map(() => ''));
  const [focusedBlankIdx, setFocusedBlankIdx] = useState<number>(0);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<NonCodingExamResultSummary | null>(null);

  const rightChoices = useMemo(
    () => seededShuffle(pairs.map((p) => p.right), questId || 'noncoding-exam'),
    [pairs, questId]
  );

  const page1DoneCount = page1Answers.filter((a) => a !== null).length;
  const page2DoneCount = pairs.filter((p) => Boolean((page2Matches[p.id] || '').trim())).length;
  const page3DoneCount = page3Blanks.filter((b) => Boolean(b.trim())).length;
  const totalItems = mcqs.length + pairs.length + blanks.length;
  const totalAnswered = page1DoneCount + page2DoneCount + page3DoneCount;

  const isLocked = isCompleted || examTimedOut || Boolean(result?.passed);

  const handleSelectPair = (leftId: string, rightVal: string) => {
    if (isLocked) return;
    setValidationMessage(null);
    setPage2Matches((prev) => {
      const next = { ...prev };
      // If another left row already holds this right option, release it so pairings stay 1-to-1.
      for (const [k, v] of Object.entries(next)) {
        if (k !== leftId && v === rightVal) {
          delete next[k];
        }
      }
      if (rightVal) {
        next[leftId] = rightVal;
      } else {
        delete next[leftId];
      }
      return next;
    });
    const nextUnpaired = pairs.find((p) => p.id !== leftId && !page2Matches[p.id]);
    if (nextUnpaired) {
      setActiveLeftId(nextUnpaired.id);
    }
  };

  const handleWordBankPick = (word: string) => {
    if (isLocked) return;
    setValidationMessage(null);
    const targetIdx =
      page3Blanks[focusedBlankIdx] !== undefined && !page3Blanks[focusedBlankIdx].trim()
        ? focusedBlankIdx
        : Math.max(0, page3Blanks.findIndex((b) => !b.trim()));
    setPage3Blanks((prev) => {
      const next = [...prev];
      next[targetIdx] = word;
      return next;
    });
    if (targetIdx + 1 < blanks.length) {
      setFocusedBlankIdx(targetIdx + 1);
    }
  };

  const handleRetry = () => {
    setResult(null);
    setValidationMessage(null);
    setServerError(null);
    setCurrentPage(1);
  };

  const handleSubmit = async () => {
    if (isLocked || submitting) return;
    setServerError(null);

    if (page1DoneCount < mcqs.length) {
      setValidationMessage(`Please answer all ${mcqs.length} questions on Page 1 before submitting.`);
      setCurrentPage(1);
      return;
    }
    if (page2DoneCount < pairs.length) {
      setValidationMessage(`Please match all ${pairs.length} concepts on Page 2 before submitting.`);
      setCurrentPage(2);
      return;
    }
    if (page3DoneCount < blanks.length) {
      setValidationMessage(`Please fill all ${blanks.length} blanks on Page 3 before submitting.`);
      setCurrentPage(3);
      return;
    }

    setValidationMessage(null);
    setSubmitting(true);

    try {
      const response = await api.post<{
        ok: boolean;
        passed: boolean;
        correct: number;
        total: number;
        percent: number;
        passPercent?: number;
        pages: NonCodingExamPageFeedback;
        receipt: string | null;
      }>('/api/quests/grade-noncoding-exam', {
        questId,
        page1Answers,
        page2Matches,
        page3Blanks,
      });

      const summary: NonCodingExamResultSummary = {
        passed: response.passed,
        correct: response.correct,
        total: response.total,
        percent: response.percent,
        passPercent: response.passPercent ?? 70,
        pages: response.pages,
        mode: 'server',
      };
      setResult(summary);

      if (response.passed) {
        if (response.receipt) {
          onExamPassed?.(response.receipt, {
            correct: response.correct,
            total: response.total,
            percent: response.percent,
          });
        } else {
          setServerError('Exam passed, but server receipt was missing. Please try submitting again.');
        }
      }
    } catch (err: unknown) {
      const status = err instanceof ApiError ? err.status : (err as { status?: number })?.status;
      const canUseDemoFallback =
        isDemoMode === true ||
        (isDemoMode !== false && !hasBrowserAuthToken() && (status === 401 || status === 0 || status === undefined));

      if (canUseDemoFallback) {
        const localSummary = evaluateLocally(spec, page1Answers, page2Matches, page3Blanks);
        setResult(localSummary);
        if (localSummary.passed) {
          onExamPassed?.(null, {
            correct: localSummary.correct,
            total: localSummary.total,
            percent: localSummary.percent,
          });
        }
      } else if (status === 401) {
        setServerError('Your session has expired. Please sign in again and re-submit your exam.');
      } else {
        const msg = err instanceof Error ? err.message : 'Could not verify your exam submission.';
        setServerError(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const renderInlineBlankPrompt = (prompt: string, bIdx: number) => {
    const parts = prompt.split(/_{3,}/);
    const itemFeedback = result?.pages.page3.items[bIdx];
    const borderColor = itemFeedback
      ? itemFeedback.correct
        ? 'var(--green)'
        : 'var(--coral)'
      : 'var(--accent)';

    const inputEl = (
      <input
        type="text"
        data-testid={`blank-input-${bIdx}`}
        aria-label={`Blank ${bIdx + 1}`}
        disabled={isLocked}
        value={page3Blanks[bIdx] ?? ''}
        onFocus={() => setFocusedBlankIdx(bIdx)}
        onChange={(e) => {
          const val = e.target.value;
          setValidationMessage(null);
          setPage3Blanks((prev) => {
            const next = [...prev];
            next[bIdx] = val;
            return next;
          });
        }}
        placeholder="Type answer..."
        style={{
          display: 'inline-block',
          minWidth: 150,
          maxWidth: 240,
          padding: '6px 10px',
          margin: '2px 6px',
          borderRadius: 8,
          border: `1.5px solid ${borderColor}`,
          background: 'var(--bg1)',
          color: 'var(--t1)',
          fontFamily: 'var(--font-mono)',
          fontSize: 13.5,
          fontWeight: 700,
        }}
      />
    );

    if (parts.length <= 1) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 14.5, color: 'var(--t1)', lineHeight: 1.5 }}>{prompt}</span>
          {inputEl}
        </div>
      );
    }

    return (
      <div style={{ fontSize: 14.5, color: 'var(--t1)', lineHeight: 1.7 }}>
        {parts.map((segment, segIdx) => (
          <React.Fragment key={segIdx}>
            <span>{segment}</span>
            {segIdx < parts.length - 1 && inputEl}
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div
      data-testid="three-page-noncoding-exam"
      style={{
        background: 'var(--bg2)',
        border: '1.5px solid var(--border)',
        borderRadius: 16,
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {/* Header + Page Counter */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
          paddingBottom: 12,
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--coral)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
            3-Page Conceptual Exam {spec.coversLabel ? `· ${spec.coversLabel}` : ''}
          </div>
          {title && (
            <h3 style={{ margin: '4px 0 0', fontSize: 17, fontWeight: 800, color: 'var(--t1)' }}>
              {title}
            </h3>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            data-testid="exam-progress-pill"
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--t2)',
              background: 'var(--bg3)',
              border: '1px solid var(--border)',
              borderRadius: 999,
              padding: '4px 10px',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {totalAnswered}/{totalItems} Answered · Pass ≥ 70%
          </span>
          <span
            data-testid="exam-page-indicator"
            style={{
              fontSize: 12.5,
              fontWeight: 800,
              color: 'var(--accent)',
              background: 'rgba(79,70,229,0.1)',
              border: '1px solid rgba(79,70,229,0.25)',
              borderRadius: 999,
              padding: '4px 12px',
              fontFamily: 'var(--font-mono)',
            }}
          >
            Page {currentPage} of 3
          </span>
        </div>
      </div>

      {/* Stepper Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { page: 1 as const, label: '1. Concept MCQs', done: `${page1DoneCount}/${mcqs.length}` },
          { page: 2 as const, label: '2. Match Concepts', done: `${page2DoneCount}/${pairs.length}` },
          { page: 3 as const, label: '3. Fill the Blanks', done: `${page3DoneCount}/${blanks.length}` },
        ].map((tab) => {
          const isActive = currentPage === tab.page;
          const pageResult =
            tab.page === 1
              ? result?.pages.page1
              : tab.page === 2
                ? result?.pages.page2
                : result?.pages.page3;
          return (
            <button
              key={tab.page}
              type="button"
              data-testid={`exam-step-${tab.page}`}
              onClick={() => setCurrentPage(tab.page)}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                border: `1.5px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
                background: isActive ? 'rgba(79,70,229,0.12)' : 'var(--bg3)',
                color: isActive ? 'var(--t1)' : 'var(--t2)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 6,
                fontSize: 12.5,
                fontWeight: 800,
              }}
            >
              <span>{tab.label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: pageResult ? (pageResult.correct === pageResult.total ? 'var(--green)' : 'var(--amber)') : 'var(--t3)' }}>
                {pageResult ? `${pageResult.correct}/${pageResult.total}` : tab.done}
              </span>
            </button>
          );
        })}
      </div>

      {/* Result Banner */}
      {result && (
        <div
          data-testid={result.passed ? 'exam-result-pass' : 'exam-result-fail'}
          style={{
            padding: '14px 16px',
            borderRadius: 12,
            border: `1.5px solid ${result.passed ? 'var(--green)' : 'var(--coral)'}`,
            background: result.passed ? 'rgba(16,185,129,0.08)' : 'rgba(244,63,94,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 900, color: result.passed ? 'var(--green)' : 'var(--coral)' }}>
              {result.passed ? '✅ Exam Passed!' : '❌ Score Below 70% — Review Feedback & Retry'}
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--t2)', marginTop: 2 }}>
              Score: <strong style={{ color: 'var(--t1)' }}>{result.correct}/{result.total} ({result.percent}%)</strong>
              {' · '}
              Page 1: {result.pages.page1.correct}/{result.pages.page1.total}
              {' · '}
              Page 2: {result.pages.page2.correct}/{result.pages.page2.total}
              {' · '}
              Page 3: {result.pages.page3.correct}/{result.pages.page3.total}
            </div>
          </div>
          {!result.passed && !isCompleted && !examTimedOut && (
            <button
              type="button"
              data-testid="btn-exam-retry"
              onClick={handleRetry}
              className="btn-ghost"
              style={{ padding: '8px 14px', fontSize: 13, fontWeight: 800 }}
            >
              ↻ Clear Results & Retry
            </button>
          )}
        </div>
      )}

      {validationMessage && (
        <div
          data-testid="exam-validation-alert"
          style={{
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid var(--amber)',
            background: 'rgba(245,158,11,0.1)',
            color: 'var(--amber)',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          ⚠️ {validationMessage}
        </div>
      )}

      {serverError && (
        <div
          data-testid="exam-server-error"
          style={{
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid var(--coral)',
            background: 'rgba(244,63,94,0.1)',
            color: 'var(--coral)',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          {serverError}
        </div>
      )}

      {/* PAGE 1: 3 MCQs */}
      {currentPage === 1 && (
        <div data-testid="exam-page-1" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {mcqs.map((q, qIdx) => {
            const selected = page1Answers[qIdx];
            const fb = result?.pages.page1.items[qIdx];
            return (
              <div
                key={q.id || qIdx}
                data-testid={`mcq-card-${qIdx}`}
                style={{
                  background: 'var(--bg3)',
                  border: `1px solid ${fb ? (fb.correct ? 'var(--green)' : 'var(--coral)') : 'var(--border)'}`,
                  borderRadius: 12,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ fontSize: 14.5, fontWeight: 800, color: 'var(--t1)' }}>
                  Q{qIdx + 1}. {q.question}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {q.options.map((opt, optIdx) => {
                    const isPicked = selected === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        data-testid={`mcq-${qIdx}-option-${optIdx}`}
                        aria-pressed={isPicked}
                        disabled={isLocked}
                        onClick={() => {
                          setValidationMessage(null);
                          setPage1Answers((prev) => {
                            const next = [...prev];
                            next[qIdx] = optIdx;
                            return next;
                          });
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '10px 14px',
                          borderRadius: 10,
                          border: `1.5px solid ${isPicked ? 'var(--accent)' : 'var(--border)'}`,
                          background: isPicked ? 'rgba(79,70,229,0.14)' : 'var(--bg2)',
                          color: 'var(--t1)',
                          fontSize: 13.5,
                          fontWeight: isPicked ? 700 : 500,
                          cursor: isLocked ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            border: `1.5px solid ${isPicked ? 'var(--accent)' : 'var(--border)'}`,
                            background: isPicked ? 'var(--accent)' : 'transparent',
                            color: isPicked ? '#fff' : 'var(--t3)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 11.5,
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {fb && (
                  <div
                    data-testid={`mcq-${qIdx}-feedback`}
                    style={{
                      fontSize: 12.5,
                      color: fb.correct ? 'var(--green)' : 'var(--coral)',
                      background: 'var(--bg2)',
                      borderRadius: 8,
                      padding: '8px 12px',
                    }}
                  >
                    <strong>{fb.correct ? '✓ Correct:' : '✗ Incorrect:'}</strong> {fb.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* PAGE 2: Match-the-Following */}
      {currentPage === 2 && (
        <div data-testid="exam-page-2" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--t2)' }}>
            {spec.page2Match?.prompt ||
              'Match each concept on the left with its matching definition or behavior on the right. Select a row or use the dropdown.'}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {/* Left Concepts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--t3)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                Concepts
              </div>
              {pairs.map((pair, idx) => {
                const matched = page2Matches[pair.id] || '';
                const isActive = activeLeftId === pair.id;
                const fb = result?.pages.page2.items[idx];
                return (
                  <div
                    key={pair.id}
                    data-testid={`match-left-${pair.id}`}
                    onClick={() => !isLocked && setActiveLeftId(pair.id)}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      background: 'var(--bg3)',
                      border: `1.5px solid ${fb ? (fb.correct ? 'var(--green)' : 'var(--coral)') : isActive ? 'var(--accent)' : 'var(--border)'}`,
                      cursor: isLocked ? 'default' : 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <strong style={{ fontSize: 13.5, color: 'var(--t1)' }}>
                        {idx + 1}. {pair.left}
                      </strong>
                      {matched && !isLocked && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectPair(pair.id, '');
                          }}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--t3)',
                            cursor: 'pointer',
                            fontSize: 12,
                          }}
                        >
                          Clear ×
                        </button>
                      )}
                    </div>
                    <select
                      data-testid={`match-select-${pair.id}`}
                      aria-label={`Match for ${pair.left}`}
                      disabled={isLocked}
                      value={matched}
                      onChange={(e) => handleSelectPair(pair.id, e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px 10px',
                        borderRadius: 8,
                        border: '1px solid var(--border)',
                        background: 'var(--bg1)',
                        color: matched ? 'var(--t1)' : 'var(--t3)',
                        fontSize: 13,
                      }}
                    >
                      <option value="">-- Choose match --</option>
                      {rightChoices.map((choice, cIdx) => (
                        <option key={cIdx} value={choice}>
                          {choice}
                        </option>
                      ))}
                    </select>
                    {fb && (
                      <div
                        data-testid={`match-feedback-${pair.id}`}
                        style={{
                          fontSize: 12,
                          color: fb.correct ? 'var(--green)' : 'var(--coral)',
                        }}
                      >
                        {fb.correct ? '✓ ' : '✗ '}
                        {fb.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Definitions Board */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--t3)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                Definitions & Outputs (Click to pair with selected concept)
              </div>
              {rightChoices.map((rightText, idx) => {
                const usedBy = pairs.find((p) => page2Matches[p.id] === rightText);
                return (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`match-right-${idx}`}
                    disabled={isLocked || !activeLeftId}
                    onClick={() => activeLeftId && handleSelectPair(activeLeftId, rightText)}
                    style={{
                      textAlign: 'left',
                      padding: 12,
                      borderRadius: 10,
                      border: `1.5px solid ${usedBy ? 'var(--accent)' : 'var(--border)'}`,
                      background: usedBy ? 'rgba(79,70,229,0.1)' : 'var(--bg3)',
                      color: 'var(--t1)',
                      fontSize: 13.5,
                      cursor: isLocked ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <span>{rightText}</span>
                    {usedBy && (
                      <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>
                        Paired
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PAGE 3: Fill in the Blanks */}
      {currentPage === 3 && (
        <div data-testid="exam-page-3" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--t2)' }}>
            {spec.page3Blanks?.prompt ||
              'Fill in each blank below with the accurate term or value (case-insensitive).'}
          </p>

          {wordBank.length > 0 && (
            <div
              data-testid="exam-word-bank"
              style={{
                background: 'var(--bg3)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: 12,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--t3)', marginRight: 4 }}>
                Word Bank:
              </span>
              {wordBank.map((word, wIdx) => (
                <button
                  key={wIdx}
                  type="button"
                  data-testid={`word-bank-chip-${wIdx}`}
                  disabled={isLocked}
                  onClick={() => handleWordBankPick(word)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 999,
                    border: '1px solid var(--border)',
                    background: 'var(--bg2)',
                    color: 'var(--accent)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: isLocked ? 'not-allowed' : 'pointer',
                  }}
                >
                  {word}
                </button>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {blanks.map((blank, bIdx) => {
              const fb = result?.pages.page3.items[bIdx];
              return (
                <div
                  key={blank.id || bIdx}
                  data-testid={`blank-card-${bIdx}`}
                  style={{
                    background: 'var(--bg3)',
                    border: `1px solid ${fb ? (fb.correct ? 'var(--green)' : 'var(--coral)') : 'var(--border)'}`,
                    borderRadius: 12,
                    padding: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {renderInlineBlankPrompt(blank.prompt, bIdx)}
                  {fb && (
                    <div
                      data-testid={`blank-feedback-${bIdx}`}
                      style={{
                        fontSize: 12.5,
                        color: fb.correct ? 'var(--green)' : 'var(--coral)',
                      }}
                    >
                      <strong>{fb.correct ? '✓ Correct:' : '✗ Incorrect:'}</strong> {fb.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          paddingTop: 12,
          borderTop: '1px solid var(--border)',
        }}
      >
        <button
          type="button"
          data-testid="btn-exam-prev"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => (p === 3 ? 2 : 1))}
          className="btn-ghost"
          style={{
            padding: '10px 18px',
            fontSize: 13.5,
            opacity: currentPage === 1 ? 0.45 : 1,
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
          }}
        >
          ← Previous Page
        </button>

        {currentPage < 3 ? (
          <button
            type="button"
            data-testid="btn-exam-next"
            onClick={() => setCurrentPage((p) => (p === 1 ? 2 : 3))}
            className="btn-primary"
            style={{ padding: '10px 22px', fontSize: 13.5, fontWeight: 800 }}
          >
            Next Page →
          </button>
        ) : (
          <button
            type="button"
            data-testid="btn-exam-submit"
            disabled={isLocked || submitting}
            onClick={handleSubmit}
            className="btn-primary"
            style={{
              padding: '10px 24px',
              fontSize: 14,
              fontWeight: 800,
              background: isLocked ? 'var(--bg3)' : 'var(--coral)',
              border: `1px solid ${isLocked ? 'var(--border)' : 'var(--coral)'}`,
              color: isLocked ? 'var(--t3)' : '#fff',
              cursor: isLocked || submitting ? 'not-allowed' : 'pointer',
            }}
          >
            {isCompleted || result?.passed
              ? 'Exam Passed ✓'
              : submitting
                ? 'Grading Exam...'
                : 'Submit Exam ✓'}
          </button>
        )}
      </div>
    </div>
  );
}
