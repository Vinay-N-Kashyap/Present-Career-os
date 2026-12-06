import type {
  DecisionFlowSpec,
  DecisionFlowVisual,
  DecisionFlowStep,
} from '@/lib/types/lessonVisual';
import type { FillRunContext } from './types';
import { applyEdit } from './applyEdit';

export async function fillDecisionFlow(
  spec: DecisionFlowSpec,
  ctx: FillRunContext
): Promise<DecisionFlowVisual> {
  const steps: DecisionFlowStep[] = [];
  const baseCode = ctx.part.code ?? '';

  for (const stepSpec of spec.steps) {
    const needsRun =
      Boolean(stepSpec.values && Object.keys(stepSpec.values).length > 0) ||
      (stepSpec.branchLabel !== undefined && typeof stepSpec.branchLabel !== 'string');
    const runResult = needsRun ? await ctx.getRunForStep(stepSpec) : undefined;

    const values: Record<string, string> | undefined = stepSpec.values ? {} : undefined;
    if (stepSpec.values && values) {
      for (const [nodeId, binding] of Object.entries(stepSpec.values)) {
        values[nodeId] = ctx.resolveBinding(binding, stepSpec, runResult);
      }
    }

    const branchLabel =
      stepSpec.branchLabel !== undefined
        ? typeof stepSpec.branchLabel === 'string'
          ? stepSpec.branchLabel
          : ctx.resolveBinding(stepSpec.branchLabel, stepSpec, runResult)
        : undefined;

    const filledStep: DecisionFlowStep = {
      at: stepSpec.at,
      caption: stepSpec.caption,
      ...(stepSpec.activeNodeId ? { activeNodeId: stepSpec.activeNodeId } : {}),
      ...(stepSpec.activeEdge ? { activeEdge: stepSpec.activeEdge } : {}),
      ...(stepSpec.visitedNodeIds ? { visitedNodeIds: stepSpec.visitedNodeIds } : {}),
      ...(values ? { values } : {}),
      ...(stepSpec.tones ? { tones: stepSpec.tones } : {}),
      ...(branchLabel !== undefined ? { branchLabel } : {}),
      ...(stepSpec.tone ? { tone: stepSpec.tone } : {}),
    };

    if (stepSpec.edit) {
      filledStep.whatIf = applyEdit(baseCode, stepSpec.edit);
    }

    steps.push(filledStep);
  }

  return {
    template: 'decision-flow',
    title: spec.title,
    nodes: spec.nodes,
    edges: spec.edges,
    steps,
    showSpaces: spec.showSpaces,
  };
}
