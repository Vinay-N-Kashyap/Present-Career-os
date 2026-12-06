import { test, expect, type Page } from '@playwright/test';

/**
 * Stage 4 Playwright E2E Spec: course-react-web (60-Day / 30-Day Remediation Suite)
 *
 * Covers:
 *  1. Day 1 & Day 2 3-Page Non-Coding Exams (Page 1 MCQs, Page 2 Match, Page 3 Blanks, fail + retry + pass)
 *  2. Dynamic Animated Visuals across `say` slides (Days 12, 21, 24) with zero fallback notes & clean InlineFormattedText
 *  3. Live Code Edit updating dynamic visuals via `jsTracer` (`change-and-run` on Day 21 Part 2 & Day 25 Part 2)
 *  4. Slide 5 `[data-testid="lesson-final-takeaways"]` & Neutral Un-Spoiled 3D Puzzle Stage (Days 21 & 25)
 *  5. Prev+Present Coding Exam UI Verification (`react-basics-exam-day-26` — Optimistic Job Sync Reducer, handling 401 guest verify nuance cleanly)
 *
 * Run (with NEXT_PUBLIC_E2E_TEST_MODE=1 build or ?testMode=true):
 *   Copy-Item <scratch>\react_60d_remediation.spec.ts tests/e2e/react_60d_remediation.spec.ts
 *   $env:NEXT_PUBLIC_E2E_TEST_MODE="1"; npx playwright test tests/e2e/react_60d_remediation.spec.ts
 */

const DAY_1_SOLUTIONS = {
  mcqs: [1, 2, 0] as const,
  matches: {
    'd1-p1': 'Parses web address and resolves the domain name to a server IP',
    'd1-p2': 'Encrypts HTTP traffic over TLS and confirms a successful reply',
    'd1-p3': 'Parsed element tree from HTML and style rule tree from CSS',
    'd1-p4': 'Combined tree containing only visible nodes that need drawing',
    'd1-p5': 'Measures box geometry, fills pixels, and merges visual layers',
    'd1-p6': 'Declarative rule deriving screen output cleanly from app data',
  } as Record<string, string>,
  blanks: ['DNS', 'HTTPS', 'Render Tree', 'Layout', 'declarative'] as const,
};

const DAY_2_SOLUTIONS = {
  mcqs: [2, 0, 1] as const,
  matches: {
    'd2-p1': 'Resolves domains to IPs and caches results until expiration',
    'd2-p2': 'Visible DOM + CSSOM nodes ready for Layout and Paint',
    'd2-p3': 'Combines painted layers smoothly without full Layout reflow',
    'd2-p4': 'Prevents binding reassignment by default; allows updates only when needed',
    'd2-p5': 'Safely detects intentional empty values since typeof null is "object"',
    'd2-p6': 'Creates a fresh shallow copy so original card objects stay untouched',
  } as Record<string, string>,
  blanks: ['HTTP 404', 'Layout', 'const', 'typeof', 'cents'] as const,
};

const DAY_26_SOLUTION = `function syncMutationReducer(state, action) {
  if (action.type === 'OPTIMISTIC_UPDATE') {
    const f = action.filters;
    let cacheKey = action.resource;
    if (f && typeof f === 'object' && Object.keys(f).length > 0) {
      const sorted = {};
      for (const k of Object.keys(f).sort()) sorted[k] = f[k];
      cacheKey = action.resource + '::' + JSON.stringify(sorted);
    }
    const items = state.items.map((j) => (j.id === action.id ? { ...j, stage: action.nextStage } : j));
    return { ...state, status: 'syncing', items, snapshot: state.items, cacheKey, retryDelayMs: 0 };
  }
  if (action.type === 'SERVER_RESPONSE') {
    const code = action.httpStatus;
    if (code >= 200 && code <= 299) {
      return { ...state, status: 'synced', snapshot: null, retryDelayMs: 0 };
    }
    const rolledItems = state.snapshot || state.items;
    if (code === 429 || code >= 500) {
      const attempt = action.attempt ?? 0;
      const baseMs = action.baseMs ?? 100;
      const maxMs = action.maxMs ?? 1000;
      return {
        ...state,
        items: rolledItems,
        status: 'retrying',
        retryDelayMs: Math.min(maxMs, baseMs * Math.pow(2, attempt)),
      };
    }
    return { ...state, items: rolledItems, status: 'rolled-back', retryDelayMs: 0 };
  }
  return state;
}`;

async function unlockWorkspaceIfNeeded(page: Page) {
  await page.waitForSelector(
    '[data-testid="teacher-select-screen"], [data-testid="quest-workspace-root"]',
    { timeout: 15000 }
  );
  const teacherScreen = page.getByTestId('teacher-select-screen');
  if (await teacherScreen.isVisible()) {
    await page.getByTestId('btn-start-quest').click();
  }
  await expect(page.getByTestId('quest-workspace-root')).toBeVisible({ timeout: 15000 });
}

async function fillThreePageExam(
  page: Page,
  answers: {
    mcqs: readonly number[];
    matches: Record<string, string>;
    blanks: readonly string[];
  }
) {
  // Page 1: 3 MCQs
  await expect(page.getByTestId('exam-page-1')).toBeVisible();
  await expect(page.getByTestId('exam-page-indicator')).toHaveText('Page 1 of 3');
  for (let qIdx = 0; qIdx < answers.mcqs.length; qIdx++) {
    await expect(page.getByTestId(`mcq-card-${qIdx}`)).toBeVisible();
    await page.getByTestId(`mcq-${qIdx}-option-${answers.mcqs[qIdx]}`).click();
  }

  // Advance to Page 2: Match the Following
  await page.getByTestId('btn-exam-next').click();
  await expect(page.getByTestId('exam-page-2')).toBeVisible();
  await expect(page.getByTestId('exam-page-indicator')).toHaveText('Page 2 of 3');
  for (const [pairId, rightValue] of Object.entries(answers.matches)) {
    await page.getByTestId(`match-select-${pairId}`).selectOption(rightValue);
  }

  // Advance to Page 3: Fill in the Blanks
  await page.getByTestId('btn-exam-next').click();
  await expect(page.getByTestId('exam-page-3')).toBeVisible();
  await expect(page.getByTestId('exam-page-indicator')).toHaveText('Page 3 of 3');
  await expect(page.getByTestId('exam-word-bank')).toBeVisible();
  for (let bIdx = 0; bIdx < answers.blanks.length; bIdx++) {
    await page.getByTestId(`blank-input-${bIdx}`).fill(answers.blanks[bIdx]);
  }
}

async function assertCleanInlineFormatting(page: Page) {
  const explain = page.getByTestId('lesson-explain');
  await expect(explain).toBeVisible({ timeout: 15000 });
  const text = await explain.innerText();
  expect(text.trim().length).toBeGreaterThan(20);
  // InlineFormattedText strips **bold** and `code` delimiters into <strong> and <code>;
  // raw literal markdown pairs (*...*, **...**, `...`) should never appear in rendered prose.
  expect(text).not.toMatch(/\*\*[^*\n]+\*\*/);
  expect(text).not.toMatch(/`[^`\n]+`/);
  expect(text).not.toMatch(/(?:^|\s)\*[A-Za-z][^*\n]*?\*(?:\s|[.,!?]|$)/);
}

async function verifyVisualStepsAdvance(page: Page, expectedTemplate: string) {
  const stageRoot = page.getByTestId('visual-stage-root');
  await expect(stageRoot).toBeVisible({ timeout: 15000 });
  await expect(stageRoot).toHaveAttribute('data-visual-template', expectedTemplate, { timeout: 15000 });
  await expect(page.getByTestId(`visual-template-${expectedTemplate}`)).toBeVisible({ timeout: 15000 });
  await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);

  const counterText = (await page.getByTestId('visual-step-counter').innerText()).trim();
  const match = counterText.match(/^(\d+)\/(\d+)$/);
  expect(match, `Expected N/M step counter, got "${counterText}"`).not.toBeNull();
  const totalSteps = Number(match![2]);
  expect(totalSteps).toBeGreaterThanOrEqual(2);

  const nextBtn = page.getByTestId('visual-next-btn');
  const seenCaptions = new Set<string>();
  seenCaptions.add((await page.getByTestId('visual-stage-caption').innerText()).trim());

  for (let s = 1; s < totalSteps; s++) {
    await expect(nextBtn).toBeEnabled();
    await nextBtn.click();
    await expect(page.getByTestId('visual-step-counter')).toHaveText(`${s + 1}/${totalSteps}`);
    await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);
    const caption = (await page.getByTestId('visual-stage-caption').innerText()).trim();
    expect(caption.length).toBeGreaterThan(0);
    seenCaptions.add(caption);
  }

  expect(seenCaptions.size).toBeGreaterThan(1);
  await expect(nextBtn).toBeDisabled();
}

async function openLessonAndAdvanceToSlide1(page: Page, questId: string) {
  await page.goto(`/quests/lesson?questId=${questId}&testMode=true`, { waitUntil: 'load' });
  await expect(page.getByTestId('lesson-card-root')).toBeVisible({ timeout: 15000 });
  await expect(page.getByTestId('lesson-intro-card')).toBeVisible({ timeout: 15000 });

  // Wait for btn-next-slide and advance from Slide 0 (Intro) to Slide 1 (Part 1)
  await page.getByTestId('btn-next-slide').click();
  await expect(page.getByTestId('lesson-explain')).toBeVisible({ timeout: 15000 });
}

test.describe('course-react-web Stage 4 E2E Remediation Spec', () => {
  test('1a. Day 1 3-page non-coding exam verifies incomplete validation, fail feedback, retry, and pass', async ({ page }) => {
    await page.goto('/quests/lesson?questId=react-basics-exam-day-1&testMode=true', { waitUntil: 'load' });
    await unlockWorkspaceIfNeeded(page);

    await expect(page.getByTestId('three-page-noncoding-exam')).toBeVisible({ timeout: 15000 });
    await expect(page.getByTestId('exam-progress-pill')).toContainText('0/14 Answered');

    // Verify validation guard if trying to submit from Page 3 before answering Page 1
    await page.getByTestId('exam-step-3').click();
    await page.getByTestId('btn-exam-submit').click();
    await expect(page.getByTestId('exam-validation-alert')).toContainText('Page 1');
    await expect(page.getByTestId('exam-page-1')).toBeVisible();

    // Deliberately submit wrong answers across all 3 pages to verify fail banner + per-item feedback
    await fillThreePageExam(page, {
      mcqs: [0, 0, 1],
      matches: {
        'd1-p1': DAY_1_SOLUTIONS.matches['d1-p2'],
        'd1-p2': DAY_1_SOLUTIONS.matches['d1-p1'],
        'd1-p3': DAY_1_SOLUTIONS.matches['d1-p4'],
        'd1-p4': DAY_1_SOLUTIONS.matches['d1-p3'],
        'd1-p5': DAY_1_SOLUTIONS.matches['d1-p6'],
        'd1-p6': DAY_1_SOLUTIONS.matches['d1-p5'],
      },
      blanks: ['wrong', 'wrong', 'wrong', 'wrong', 'wrong'],
    });
    await page.getByTestId('btn-exam-submit').click();

    const failBanner = page.getByTestId('exam-result-fail');
    await expect(failBanner).toBeVisible({ timeout: 10000 });
    await expect(failBanner).toContainText('Score: 0/14 (0%)');
    await expect(failBanner).toContainText('Page 1: 0/3');
    await expect(failBanner).toContainText('Page 2: 0/6');
    await expect(failBanner).toContainText('Page 3: 0/5');
    await expect(page.getByTestId('blank-feedback-0')).toContainText('Incorrect:');

    // Retry and submit all correct answers
    await page.getByTestId('btn-exam-retry').click();
    await fillThreePageExam(page, DAY_1_SOLUTIONS);
    await expect(page.getByTestId('exam-progress-pill')).toContainText('14/14 Answered');
    await page.getByTestId('btn-exam-submit').click();

    // QuestWorkspaceClient transitions to workspace-completion-screen on pass,
    // or displays exam-result-pass inside the exam container.
    await expect(
      page.locator('[data-testid="workspace-completion-screen"], [data-testid="exam-result-pass"]').first()
    ).toBeVisible({ timeout: 10000 });
  });

  test('1b. Day 2 3-page non-coding exam passes cleanly across MCQs, Match, and Word Bank Blanks', async ({ page }) => {
    await page.goto('/quests/lesson?questId=react-basics-exam-day-2&testMode=true', { waitUntil: 'load' });
    await unlockWorkspaceIfNeeded(page);

    await expect(page.getByTestId('three-page-noncoding-exam')).toBeVisible({ timeout: 15000 });
    await expect(page.getByTestId('exam-progress-pill')).toContainText('0/14 Answered');

    await fillThreePageExam(page, DAY_2_SOLUTIONS);
    await expect(page.getByTestId('exam-progress-pill')).toContainText('14/14 Answered');
    await page.getByTestId('btn-exam-submit').click();

    await expect(
      page.locator('[data-testid="workspace-completion-screen"], [data-testid="exam-result-pass"]').first()
    ).toBeVisible({ timeout: 10000 });
  });

  test('2a. Day 21 dynamic visuals advance across all 5 parts with zero fallback notes and clean InlineFormattedText', async ({ page }) => {
    await openLessonAndAdvanceToSlide1(page, 'react-basics-lecture1-day-21');

    const expectedTemplates = [
      'analogy-scene',
      'decision-flow',
      'component-tree',
      'compare',
      'architecture-map',
    ] as const;

    for (let idx = 0; idx < expectedTemplates.length; idx++) {
      const tpl = expectedTemplates[idx];
      await assertCleanInlineFormatting(page);
      await verifyVisualStepsAdvance(page, tpl);

      if (tpl === 'analogy-scene') {
        await expect(page.getByTestId('analogy-scene-template-root')).toBeVisible();
      } else if (tpl === 'decision-flow') {
        await expect(page.getByTestId('decision-flow-template-root')).toBeVisible();
      } else if (tpl === 'component-tree') {
        await expect(page.getByTestId('component-tree-template-root')).toBeVisible();
      } else if (tpl === 'architecture-map') {
        await expect(page.getByTestId('architecture-map-template-root')).toBeVisible();
      }

      if (idx < expectedTemplates.length - 1) {
        await page.getByTestId('btn-next-slide').click();
      }
    }
  });

  test('2b. Day 24 dynamic visuals advance across all 5 parts (including states & architecture-map) cleanly', async ({ page }) => {
    await openLessonAndAdvanceToSlide1(page, 'react-basics-lecture1-day-24');

    const expectedTemplates = [
      'compare',
      'sequence',
      'states',
      'decision-flow',
      'architecture-map',
    ] as const;

    for (let idx = 0; idx < expectedTemplates.length; idx++) {
      const tpl = expectedTemplates[idx];
      await assertCleanInlineFormatting(page);
      await verifyVisualStepsAdvance(page, tpl);

      if (tpl === 'states') {
        await expect(page.getByTestId('states-template-root')).toBeVisible();
      } else if (tpl === 'decision-flow') {
        await expect(page.getByTestId('decision-flow-template-root')).toBeVisible();
      } else if (tpl === 'architecture-map') {
        await expect(page.getByTestId('architecture-map-template-root')).toBeVisible();
      }

      if (idx < expectedTemplates.length - 1) {
        await page.getByTestId('btn-next-slide').click();
      }
    }
  });

  test('2c. Day 12 dynamic visuals advance across analogy-scene, sequence, states, compare, and decision-flow', async ({ page }) => {
    await openLessonAndAdvanceToSlide1(page, 'react-basics-lecture1-day-12');

    const expectedTemplates = [
      'analogy-scene',
      'sequence',
      'states',
      'compare',
      'decision-flow',
    ] as const;

    for (let idx = 0; idx < expectedTemplates.length; idx++) {
      const tpl = expectedTemplates[idx];
      await assertCleanInlineFormatting(page);
      await verifyVisualStepsAdvance(page, tpl);

      if (tpl === 'analogy-scene') {
        await expect(page.getByTestId('analogy-scene-template-root')).toHaveAttribute('data-scene-type', 'locker-room');
      } else if (tpl === 'states') {
        await expect(page.getByTestId('states-template-root')).toBeVisible();
      } else if (tpl === 'decision-flow') {
        await expect(page.getByTestId('decision-flow-template-root')).toBeVisible();
      }

      if (idx < expectedTemplates.length - 1) {
        await page.getByTestId('btn-next-slide').click();
      }
    }
  });

  test('3a. Day 21 Part 2 change-and-run: untouched run passes, live edit updates decision-flow via jsTracer without fallback note', async ({ page }) => {
    await openLessonAndAdvanceToSlide1(page, 'react-basics-lecture1-day-21');

    // Move to Part 2 (Slide index 2)
    await page.getByTestId('btn-next-slide').click();
    await expect(page.getByTestId('visual-template-decision-flow')).toBeVisible({ timeout: 15000 });

    const runBtn = page.getByTestId('btn-run-code');
    const codeInput = page.getByTestId('lesson-code-input');
    await expect(codeInput).toBeVisible();

    // 1. Run untouched code -> data-output-status="ok" and zero fallback note
    await runBtn.click();
    await expect(runBtn).not.toHaveText(/Running/, { timeout: 15000 });
    const outputBox = page.getByTestId('lesson-code-output');
    await expect(outputBox).toBeVisible();
    await expect(outputBox).toHaveAttribute('data-output-status', 'ok');
    await expect(outputBox).toContainText('theme: dark');
    await expect(outputBox).toContainText('compact: false');
    await expect(outputBox).toContainText('count: 0');
    await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);

    // 2. Edit values while keeping `providers` intact -> live visual and output reflect edited values
    const initialCode = await codeInput.inputValue();
    expect(initialCode).toContain("ctx_theme: 'dark'");
    const updatedCode = initialCode
      .replace("ctx_theme: 'dark'", "ctx_theme: 'neon'")
      .replace('ctx_compact: false', 'ctx_compact: true')
      .replace('ctx_count: 0', 'ctx_count: 77');
    await codeInput.fill(updatedCode);

    await runBtn.click();
    await expect(runBtn).not.toHaveText(/Running/, { timeout: 15000 });
    await expect(outputBox).toHaveAttribute('data-output-status', 'ok');
    await expect(outputBox).toContainText('theme: neon');
    await expect(outputBox).toContainText('compact: true');
    await expect(outputBox).toContainText('count: 77');
    await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);

    // Advance to visual step 3 (index 2: branchLabel = out:3, n_keep = out:4) & step 4 (index 3: n_providers = out:1)
    await page.getByTestId('visual-step-dot-2').click();
    await expect(page.getByTestId('decision-flow-branch-pill')).toContainText('compact: true');
    await expect(page.locator('[aria-label*="Keep Value: count: 77"]')).toBeVisible();

    await page.getByTestId('visual-step-dot-3').click();
    await expect(page.locator('[aria-label*="providers: theme: neon"]')).toBeVisible();
    await expect(page.locator('[aria-label*="!== undefined?: count: 77"]')).toBeVisible();
  });

  test('3b. Day 25 Part 2 change-and-run: live edit changes inventoryReducer inputs & branches in decision-flow via jsTracer', async ({ page }) => {
    await openLessonAndAdvanceToSlide1(page, 'react-basics-lecture1-day-25');

    // Move to Part 2 (inventoryReducer)
    await page.getByTestId('btn-next-slide').click();
    await expect(page.getByTestId('visual-template-decision-flow')).toBeVisible({ timeout: 15000 });

    const runBtn = page.getByTestId('btn-run-code');
    const codeInput = page.getByTestId('lesson-code-input');

    // 1. Run untouched code
    await runBtn.click();
    await expect(runBtn).not.toHaveText(/Running/, { timeout: 15000 });
    const outputBox = page.getByTestId('lesson-code-output');
    await expect(outputBox).toHaveAttribute('data-output-status', 'ok');
    await expect(outputBox).toContainText('reserve 30 of 100 -> 70');
    await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);

    // 2. Edit inventoryReducer inputs & trigger a different RESERVE calculation + UNKNOWN/RESTOCK branch
    const initialCode = await codeInput.inputValue();
    const updatedCode = initialCode
      .replace(
        "console.log('reserve 30 of 100 -> ' + inventoryReducer(100, { type: 'RESERVE', quantity: 30 }));",
        "console.log('reserve 45 of 150 -> ' + inventoryReducer(150, { type: 'RESERVE', quantity: 45 }));"
      )
      .replace(
        "console.log('unknown action on 40 -> ' + inventoryReducer(40, { type: 'UNKNOWN', quantity: 5 }));",
        "console.log('restock 40 + 60 -> ' + inventoryReducer(40, { type: 'RESTOCK', quantity: 60 }));"
      );
    await codeInput.fill(updatedCode);

    await runBtn.click();
    await expect(runBtn).not.toHaveText(/Running/, { timeout: 15000 });
    await expect(outputBox).toHaveAttribute('data-output-status', 'ok');
    await expect(outputBox).toContainText('reserve 45 of 150 -> 105');
    await expect(outputBox).toContainText('restock 40 + 60 -> 100');
    await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);

    // Step 1 reflects live out:1 ("reserve 45 of 150 -> 105") without fallback note
    await page.getByTestId('visual-step-dot-0').click();
    await expect(page.locator('[aria-label*="stock - qty: reserve 45 of 150 -> 105"]')).toBeVisible();
  });

  for (const day of [21, 25] as const) {
    test(`4. Day ${day}: Slide 5 shows lesson-final-takeaways and Puzzle stage hides TRAP/Decoy/rose spoilers before verification`, async ({ page }) => {
      await openLessonAndAdvanceToSlide1(page, `react-basics-lecture1-day-${day}`);

      // Step through Parts 1 -> 5
      for (let step = 1; step < 5; step++) {
        await page.getByTestId('btn-next-slide').click();
        await expect(page.getByTestId('lesson-explain')).toBeVisible({ timeout: 15000 });
      }

      // Part 5 (Slide 5) must display lesson-final-takeaways
      const takeaways = page.getByTestId('lesson-final-takeaways');
      await expect(takeaways).toBeVisible({ timeout: 10000 });
      await expect(takeaways).toContainText("Today's Key Takeaways");
      await expect(takeaways).toContainText('Project Milestone');

      // Advance to Puzzle Stage
      await page.getByTestId('btn-next-slide').click();
      const puzzleStage = page.getByTestId('lesson-puzzle-stage');
      await expect(puzzleStage).toBeVisible({ timeout: 15000 });
      await expect(page.getByTestId('btn-verify-puzzle')).toBeVisible();

      // Verify zero spoiler leaks before clicking btn-verify-puzzle
      const preVerifyInspection = await puzzleStage.evaluate((root) => {
        const text = root.textContent || '';
        const roseClassCount = root.querySelectorAll('[class*="rose"]').length;
        const buttons = Array.from(root.querySelectorAll('button'));
        const roseStyledCount = buttons.filter((btn) => {
          const styleAttr = (btn.getAttribute('style') || '').toLowerCase();
          const computed = window.getComputedStyle(btn);
          const border = computed.borderColor.toLowerCase();
          const bg = computed.backgroundColor.toLowerCase();
          return (
            styleAttr.includes('f43f5e') ||
            styleAttr.includes('fb7185') ||
            border.includes('244, 63, 94') ||
            bg.includes('244, 63, 94')
          );
        }).length;
        return { text, roseClassCount, roseStyledCount };
      });

      expect(preVerifyInspection.text).not.toMatch(/\bTRAP\b/);
      expect(preVerifyInspection.text).not.toMatch(/Decoy\s*:/i);
      expect(preVerifyInspection.text).not.toMatch(/\bANTI-PATTERN\b/);
      expect(preVerifyInspection.roseClassCount).toBe(0);
      expect(preVerifyInspection.roseStyledCount).toBe(0);

      // Snap the 5 valid guided cubes and verify puzzle completion unlocks Rapid-Fire CTA
      for (let i = 0; i < 5; i++) {
        await page.getByTestId('btn-snap-guided-cube').click();
      }
      await page.getByTestId('btn-verify-puzzle').click();
      await expect(puzzleStage).toContainText('3D Architecture Verified!');
      await expect(page.getByTestId('btn-complete-puzzle')).toBeVisible();
    });
  }

  test('5. Day 26 Prev+Present Coding Exam unlocks, shows Optimistic Job Sync Reducer, checks fail->pass logs & handles 401 guest verify nuance', async ({ page }) => {
    await page.goto('/quests/lesson?questId=react-basics-exam-day-26&testMode=true', { waitUntil: 'load' });
    await unlockWorkspaceIfNeeded(page);

    await expect(page.getByTestId('quest-workspace-title')).toContainText('Optimistic Job Sync Reducer');
    await expect(page.getByTestId('quest-category-badge')).toContainText('PROCTOR EXAM');

    const codeInput = page.getByTestId('workspace-code-input');
    await expect(codeInput).toBeVisible();
    await expect(codeInput).toHaveValue(/function syncMutationReducer\(state, action\)/);

    // Toggle hint to verify guidance is available
    const hintBtn = page.getByTestId('btn-toggle-quest-hint');
    await expect(hintBtn).toBeVisible();
    await hintBtn.click();
    await expect(page.getByTestId('quest-workspace-root')).toContainText('OPTIMISTIC_UPDATE');

    // Submit starter code first to confirm failing assertion path
    await page.getByTestId('btn-submit-workspace').click();
    await expect(page.getByTestId('workspace-output-badge')).toBeVisible({ timeout: 15000 });
    await expect(page.getByTestId('workspace-output-badge')).toHaveAttribute('data-status', 'fail');
    await expect(page.getByTestId('workspace-terminal-logs')).toContainText('[FAIL]');

    // Enter valid hint-derived solution and submit
    await codeInput.fill(DAY_26_SOLUTION);
    await page.getByTestId('btn-submit-workspace').click();

    // Wait for sandbox test logs or completion screen
    await expect(
      page.locator('[data-testid="workspace-completion-screen"], [data-testid="workspace-output-badge"]').first()
    ).toBeVisible({ timeout: 15000 });

    const completionVisible = await page.getByTestId('workspace-completion-screen').isVisible();
    if (completionVisible) {
      await expect(page.getByTestId('workspace-completion-screen')).toContainText('Quest Completed!');
    } else {
      // Even when /api/quests/verify returns 401 in unauthenticated guest/testMode,
      // the in-browser sandbox logs must clearly confirm [PASS] All checks passed.
      const logs = page.getByTestId('workspace-terminal-logs');
      await expect(logs).toContainText('[PASS] All checks passed.');

      const badge = page.getByTestId('workspace-output-badge');
      const statusAttr = await badge.getAttribute('data-status');
      if (statusAttr === 'pass') {
        await expect(badge).toContainText(/Verification Passed/i);
      } else {
        // Explicit 401 guest verify nuance: tests passed locally, server rejected unauthenticated save
        await expect(badge).toContainText(/Your tests passed, but your session has expired/i);
      }
    }
  });

  test('6. Day 8 TSX coding exam unlocks, fails starter, and passes verified TrackerSummaryCard solution', async ({ page }) => {
    const DAY_8_TSX_SOLUTION = `function TrackerSummaryCard({ owner, savedJson }: { owner: string; savedJson: string }) {
  let jobs: Array<{ status?: string }> = [];
  try {
    const parsed = JSON.parse(savedJson);
    if (Array.isArray(parsed)) jobs = parsed;
  } catch {
    jobs = [];
  }
  const total = jobs.length;
  const interviews = jobs.filter(j => j && j.status === 'interview').length;
  return (
    <section className="tracker-card">
      <h2>Board: {owner}</h2>
      <p>{total} tracked, {interviews} interviews</p>
    </section>
  );
}`;
    await page.goto('/quests/lesson?questId=react-basics-exam-day-8&testMode=true', { waitUntil: 'load' });
    await unlockWorkspaceIfNeeded(page);

    const codeInput = page.getByTestId('workspace-code-input');
    await expect(codeInput).toBeVisible();
    await expect(codeInput).toHaveValue(/TrackerSummaryCard/);

    await page.getByTestId('btn-submit-workspace').click();
    await expect(page.getByTestId('workspace-output-badge')).toBeVisible({ timeout: 15000 });
    await expect(page.getByTestId('workspace-output-badge')).toHaveAttribute('data-status', 'fail');

    await codeInput.fill(DAY_8_TSX_SOLUTION);
    await page.getByTestId('btn-submit-workspace').click();
    await expect(
      page.locator('[data-testid="workspace-completion-screen"], [data-testid="workspace-output-badge"]').first()
    ).toBeVisible({ timeout: 15000 });
    if (!(await page.getByTestId('workspace-completion-screen').isVisible())) {
      await expect(page.getByTestId('workspace-terminal-logs')).toContainText('[PASS] All checks passed.');
    }
  });

  test('7. Day 43 lesson renders clean prose, zero [object Object] visuals, and un-spoiled 3D puzzle stage', async ({ page }) => {
    await openLessonAndAdvanceToSlide1(page, 'react-basics-lecture1-day-43');
    const templates = ['compare', 'component-tree', 'states', 'analogy-scene', 'sequence'];
    for (let i = 0; i < templates.length; i++) {
      await assertCleanInlineFormatting(page);
      await expect(page.getByTestId('visual-stage-root')).toHaveAttribute('data-visual-template', templates[i], { timeout: 15000 });
      await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);
      const stageHtml = await page.getByTestId('visual-stage-root').innerHTML();
      expect(stageHtml).not.toContain('[object Object]');
      if (i < templates.length - 1) {
        await page.getByTestId('btn-next-slide').click();
        await expect(page.getByTestId('lesson-explain')).toBeVisible({ timeout: 15000 });
      }
    }

    await page.getByTestId('btn-next-slide').click();
    const puzzleStage = page.getByTestId('lesson-puzzle-stage');
    await expect(puzzleStage).toBeVisible({ timeout: 15000 });
    const preVerifyText = (await puzzleStage.textContent()) || '';
    expect(preVerifyText).not.toMatch(/\bTRAP\b/);
    expect(preVerifyText).not.toMatch(/Decoy\s*:/i);
    expect(preVerifyText).not.toMatch(/\bANTI-PATTERN\b/);
  });

  test('8. Day 57 & Day 60 lessons render clean markdown under tappable underlines and upgraded visuals with zero [object Object]', async ({ page }) => {
    for (const cfg of [
      { questId: 'react-basics-lecture1-day-57', templates: ['decision-flow', 'compare', 'architecture-map', 'architecture-map', 'states'] },
      { questId: 'react-basics-lecture1-day-60', templates: ['architecture-map', 'decision-flow', 'boxes', 'states', 'analogy-scene'] },
    ]) {
      await openLessonAndAdvanceToSlide1(page, cfg.questId);
      for (let i = 0; i < cfg.templates.length; i++) {
        await assertCleanInlineFormatting(page);
        await expect(page.getByTestId('visual-stage-root')).toHaveAttribute('data-visual-template', cfg.templates[i], { timeout: 15000 });
        await expect(page.getByTestId('visual-fallback-note')).toHaveCount(0);
        const stageHtml = await page.getByTestId('visual-stage-root').innerHTML();
        expect(stageHtml).not.toContain('[object Object]');
        if (i < cfg.templates.length - 1) {
          await page.getByTestId('btn-next-slide').click();
          await expect(page.getByTestId('lesson-explain')).toBeVisible({ timeout: 15000 });
        }
      }
    }
  });

  test('9. Day 58 & Day 60 Prev+Present Coding Exams unlock without React #310 and pass verified solutions', async ({ page }) => {
    const exams = [
      {
        questId: 'react-basics-exam-day-58',
        fnPattern: /resolveSafeWorkspaceGraph/,
        solution: `function resolveSafeWorkspaceGraph(recordMap, parentId, dependencies) {
  const parent = recordMap && Object.hasOwn(recordMap, parentId) ? recordMap[parentId] : null;
  const kids = (parent && Array.isArray(parent.content))
    ? parent.content.map((id) => (Object.hasOwn(recordMap, id) ? recordMap[id] : null)).filter(Boolean)
    : [];
  const childIds = kids.map((k) => k.id);
  let acyclic = true;
  for (const start of Object.keys(dependencies || {})) {
    const seen = new Set([start]);
    let curr = dependencies[start];
    while (curr != null && Object.hasOwn(dependencies, curr)) {
      if (seen.has(curr)) { acyclic = false; break; }
      seen.add(curr);
      curr = dependencies[curr];
    }
    if (!acyclic || (curr != null && seen.has(curr))) { acyclic = false; break; }
  }
  return {
    childCount: childIds.length,
    childIds,
    acyclic,
    status: acyclic ? (childIds.length > 0 ? 'WORKSPACE_READY' : 'EMPTY_BLOCK') : 'BLOCKED_CYCLE',
  };
}`,
      },
      {
        questId: 'react-basics-exam-day-60',
        fnPattern: /certifyHyperGridCapstone/,
        solution: `function certifyHyperGridCapstone(resultsArray, stageDurations, maxBudgetMs, daysCompleted, milestonesDone) {
  const totalDuration = Number(stageDurations.reduce((a, b) => a + b, 0).toFixed(2));
  const withinBudget = totalDuration <= maxBudgetMs;
  const empty = !resultsArray || resultsArray.length === 0;
  const count = empty ? 0 : resultsArray.filter(Boolean).length;
  const score = empty ? 0 : Number(((count / resultsArray.length) * 100).toFixed(2));
  const slaCertified = !empty && count === resultsArray.length;
  const complete = slaCertified && withinBudget && daysCompleted === 60 && milestonesDone === 10;
  return {
    score,
    slaCertified,
    totalDuration,
    withinBudget,
    complete,
    title: complete ? 'DISTINGUISHED_FULL_STACK_REACT_ARCHITECT' : 'IN_PROGRESS',
  };
}`,
      },
    ];

    for (const ex of exams) {
      await page.goto(`/quests/lesson?questId=${ex.questId}&testMode=true`, { waitUntil: 'load' });
      await unlockWorkspaceIfNeeded(page);
      const codeInput = page.getByTestId('workspace-code-input');
      await expect(codeInput).toBeVisible();
      await expect(codeInput).toHaveValue(ex.fnPattern);

      await page.getByTestId('btn-submit-workspace').click();
      await expect(page.getByTestId('workspace-output-badge')).toBeVisible({ timeout: 15000 });
      await expect(page.getByTestId('workspace-output-badge')).toHaveAttribute('data-status', 'fail');

      await codeInput.fill(ex.solution);
      await page.getByTestId('btn-submit-workspace').click();
      await expect(
        page.locator('[data-testid="workspace-completion-screen"], [data-testid="workspace-output-badge"]').first()
      ).toBeVisible({ timeout: 15000 });
      if (!(await page.getByTestId('workspace-completion-screen').isVisible())) {
        await expect(page.getByTestId('workspace-terminal-logs')).toContainText('[PASS] All checks passed.');
      }
    }
  });
});
