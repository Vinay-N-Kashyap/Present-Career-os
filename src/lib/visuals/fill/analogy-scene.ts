import type {
  AnalogySceneSpec,
  AnalogySceneVisual,
  AnalogySceneStep,
} from '@/lib/types/lessonVisual';
import type { FillRunContext } from './types';
import { applyEdit } from './applyEdit';

export async function fillAnalogyScene(
  spec: AnalogySceneSpec,
  ctx: FillRunContext
): Promise<AnalogySceneVisual> {
  const steps: AnalogySceneStep[] = [];
  const baseCode = ctx.part.code ?? '';

  for (const stepSpec of spec.steps) {
    const needsRun =
      Boolean(stepSpec.values && Object.keys(stepSpec.values).length > 0) ||
      (stepSpec.callout !== undefined && typeof stepSpec.callout !== 'string') ||
      (stepSpec.statusBadge !== undefined && typeof stepSpec.statusBadge !== 'string');
    const runResult = needsRun ? await ctx.getRunForStep(stepSpec) : undefined;

    const values: Record<string, string> | undefined = stepSpec.values ? {} : undefined;
    if (stepSpec.values && values) {
      for (const [itemId, binding] of Object.entries(stepSpec.values)) {
        values[itemId] = ctx.resolveBinding(binding, stepSpec, runResult);
      }
    }

    const callout =
      stepSpec.callout !== undefined
        ? typeof stepSpec.callout === 'string'
          ? stepSpec.callout
          : ctx.resolveBinding(stepSpec.callout, stepSpec, runResult)
        : undefined;

    const statusBadge =
      stepSpec.statusBadge !== undefined
        ? typeof stepSpec.statusBadge === 'string'
          ? stepSpec.statusBadge
          : ctx.resolveBinding(stepSpec.statusBadge, stepSpec, runResult)
        : undefined;

    const filledStep: AnalogySceneStep = {
      at: stepSpec.at,
      caption: stepSpec.caption,
      ...(stepSpec.activeId ? { activeId: stepSpec.activeId } : {}),
      ...(stepSpec.activeIds ? { activeIds: stepSpec.activeIds } : {}),
      ...(stepSpec.activePath ? { activePath: stepSpec.activePath } : {}),
      ...(callout !== undefined ? { callout } : {}),
      ...(stepSpec.calloutTargetId ? { calloutTargetId: stepSpec.calloutTargetId } : {}),
      ...(values ? { values } : {}),
      ...(stepSpec.tones ? { tones: stepSpec.tones } : {}),
      ...(statusBadge !== undefined ? { statusBadge } : {}),
      ...(stepSpec.tone ? { tone: stepSpec.tone } : {}),
    };

    if (stepSpec.edit) {
      filledStep.whatIf = applyEdit(baseCode, stepSpec.edit);
    }

    steps.push(filledStep);
  }

  return {
    template: 'analogy-scene',
    title: spec.title,
    sceneType: spec.sceneType,
    ...(spec.nodes ? { nodes: spec.nodes } : {}),
    ...(spec.actors ? { actors: spec.actors } : {}),
    ...(spec.slots ? { slots: spec.slots } : {}),
    ...(spec.edges ? { edges: spec.edges } : {}),
    steps,
    showSpaces: spec.showSpaces,
  };
}
