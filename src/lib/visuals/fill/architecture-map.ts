import type {
  ArchitectureMapSpec,
  ArchitectureMapVisual,
  ArchitectureMapStep,
} from '@/lib/types/lessonVisual';
import type { FillRunContext } from './types';
import { applyEdit } from './applyEdit';

export async function fillArchitectureMap(
  spec: ArchitectureMapSpec,
  ctx: FillRunContext
): Promise<ArchitectureMapVisual> {
  const steps: ArchitectureMapStep[] = [];
  const baseCode = ctx.part.code ?? '';

  for (const stepSpec of spec.steps) {
    const hasBadgeBinding =
      stepSpec.badges && Object.values(stepSpec.badges).some((v) => typeof v !== 'string');
    const needsRun =
      Boolean(stepSpec.values && Object.keys(stepSpec.values).length > 0) ||
      Boolean(hasBadgeBinding) ||
      (stepSpec.packetLabel !== undefined && typeof stepSpec.packetLabel !== 'string');
    const runResult = needsRun ? await ctx.getRunForStep(stepSpec) : undefined;

    const values: Record<string, string> | undefined = stepSpec.values ? {} : undefined;
    if (stepSpec.values && values) {
      for (const [nodeId, binding] of Object.entries(stepSpec.values)) {
        values[nodeId] = ctx.resolveBinding(binding, stepSpec, runResult);
      }
    }

    const badges: Record<string, string> | undefined = stepSpec.badges ? {} : undefined;
    if (stepSpec.badges && badges) {
      for (const [nodeId, bOrStr] of Object.entries(stepSpec.badges)) {
        badges[nodeId] =
          typeof bOrStr === 'string'
            ? bOrStr
            : ctx.resolveBinding(bOrStr, stepSpec, runResult);
      }
    }

    const packetLabel =
      stepSpec.packetLabel !== undefined
        ? typeof stepSpec.packetLabel === 'string'
          ? stepSpec.packetLabel
          : ctx.resolveBinding(stepSpec.packetLabel, stepSpec, runResult)
        : undefined;

    const filledStep: ArchitectureMapStep = {
      at: stepSpec.at,
      caption: stepSpec.caption,
      ...(stepSpec.activeNodeId ? { activeNodeId: stepSpec.activeNodeId } : {}),
      ...(stepSpec.activeGroupId ? { activeGroupId: stepSpec.activeGroupId } : {}),
      ...(stepSpec.activeEdge ? { activeEdge: stepSpec.activeEdge } : {}),
      ...(stepSpec.activeEdges ? { activeEdges: stepSpec.activeEdges } : {}),
      ...(values ? { values } : {}),
      ...(badges ? { badges } : {}),
      ...(stepSpec.tones ? { tones: stepSpec.tones } : {}),
      ...(packetLabel !== undefined ? { packetLabel } : {}),
      ...(stepSpec.tone ? { tone: stepSpec.tone } : {}),
    };

    if (stepSpec.edit) {
      filledStep.whatIf = applyEdit(baseCode, stepSpec.edit);
    }

    steps.push(filledStep);
  }

  return {
    template: 'architecture-map',
    title: spec.title,
    groups: spec.groups,
    nodes: spec.nodes,
    edges: spec.edges,
    steps,
    showSpaces: spec.showSpaces,
  };
}
