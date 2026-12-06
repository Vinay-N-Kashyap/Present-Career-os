import { z } from 'zod';
import type { VisualAt, VisualTone } from '@/lib/types/lessonVisual';

// --- Bindings (Plan C2) ---
export const varBindingSchema = z.object({
  var: z.string().min(1),
  line: z.number().int().positive(),
  hit: z.number().int().positive().optional(),
  as: z.literal('type').optional(),
});

export const outBindingSchema = z.object({
  out: z.number().int().positive(),
});

export const tableBindingSchema = z.object({
  table: z.number().int().positive(),
  row: z.number().int().nonnegative().optional(),
  col: z.string().min(1).optional(),
});

export const errorBindingSchema = z.object({
  error: z.literal(true),
});

export const textBindingSchema = z.object({
  text: z.string(),
});

export const bindingSchema = z.union([
  varBindingSchema,
  outBindingSchema,
  tableBindingSchema,
  errorBindingSchema,
  textBindingSchema,
]);

// --- Changed Code ("what if" edits) ---
export const replaceLineEditSchema = z.object({
  replaceLine: z.object({
    line: z.number().int().positive(),
    text: z.string(),
  }),
});

export const appendLinesEditSchema = z.object({
  appendLines: z.array(z.string()).min(1),
});

export const stepEditSchema = z.union([
  replaceLineEditSchema,
  appendLinesEditSchema,
]);

// --- Spoken Line & Tone Schemas ---
export const visualAtSchema = z.custom<VisualAt>(
  (val) => {
    if (typeof val !== 'string') return false;
    if (val === 'intro' || val === 'example' || val === 'tryIt') return true;
    return /^say\d+$/.test(val);
  },
  {
    message: 'Expected "intro", "example", "tryIt", or "say<N>"',
  }
);

export const visualToneSchema = z.enum(['data', 'ok', 'error', 'idle']) as z.ZodType<VisualTone>;

// --- Step Base Schema ---
export const stepBaseSpecSchema = z.object({
  at: visualAtSchema,
  caption: z.string().max(80),
  edit: stepEditSchema.optional(),
});

export const nodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  tappable: z.boolean().optional(),
});

// --- Template 1: flow ---
export const flowStepSpecSchema = stepBaseSpecSchema.extend({
  values: z.record(z.string(), bindingSchema),
  tones: z.record(z.string(), visualToneSchema).optional(),
  arrows: z.array(z.tuple([z.string(), z.string()])).optional(),
  activeArrow: z.tuple([z.string(), z.string()]).optional(),
  highlights: z.array(z.string()).optional(),
});

export const flowSpecSchema = z.object({
  template: z.literal('flow'),
  title: z.string().min(1),
  nodes: z.array(nodeSchema).min(1).max(6),
  steps: z.array(flowStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 2: boxes ---
export const boxesStepSpecSchema = stepBaseSpecSchema.extend({
  values: z.record(z.string(), bindingSchema),
  tones: z.record(z.string(), visualToneSchema).optional(),
  types: z.record(z.string(), z.union([bindingSchema, z.string()])).optional(),
});

export const boxesSpecSchema = z.object({
  template: z.literal('boxes'),
  title: z.string().min(1),
  boxes: z.array(nodeSchema).min(1).max(6),
  steps: z.array(boxesStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 3: table ---
export const tableRowSpecSchema = z.object({
  cells: z.array(bindingSchema).min(2).max(5),
  tone: visualToneSchema.optional().default('idle'),
});

export const tableStepSpecSchema = stepBaseSpecSchema.extend({
  rows: z.array(tableRowSpecSchema).max(6),
});

export const tableSpecSchema = z.object({
  template: z.literal('table'),
  title: z.string().min(1),
  columns: z.array(z.string().min(1)).min(2).max(5),
  steps: z.array(tableStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 4: letters ---
export const lettersStepSpecSchema = stepBaseSpecSchema.extend({
  pointer: z.number().int().optional(),
  range: z.tuple([z.number().int(), z.number().int()]).optional(),
  result: bindingSchema,
  tone: visualToneSchema.optional().default('idle'),
});

export const lettersSpecSchema = z.object({
  template: z.literal('letters'),
  title: z.string().min(1),
  text: z.string(),
  steps: z.array(lettersStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 5: compare ---
export const comparePanelSpecSchema = z.object({
  code: z.string(),
  result: bindingSchema,
  tone: visualToneSchema.optional().default('idle'),
  checks: z.array(z.string()).optional(),
  whatIf: z.string().optional(),
});

export const compareStepSpecSchema = stepBaseSpecSchema.extend({
  left: comparePanelSpecSchema,
  right: comparePanelSpecSchema,
});

export const compareSpecSchema = z.object({
  template: z.literal('compare'),
  title: z.string().min(1),
  leftLabel: z.string(),
  rightLabel: z.string(),
  steps: z.array(compareStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 6: cells ---
export const cellsPointerSchema = z.object({
  name: z.string().min(1),
  index: z.number().int().nonnegative(),
  tone: visualToneSchema.optional(),
});

export const cellsStepSpecSchema = stepBaseSpecSchema.extend({
  items: z.union([bindingSchema, z.array(bindingSchema)]),
  pointers: z.array(cellsPointerSchema).max(3).optional(),
  highlightRange: z.tuple([z.number().int(), z.number().int()]).optional(),
  tones: z.record(z.string(), visualToneSchema).optional(),
});

export const cellsSpecSchema = z.object({
  template: z.literal('cells'),
  title: z.string().min(1),
  steps: z.array(cellsStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 7: stack-queue ---
export const stackQueueStepSpecSchema = stepBaseSpecSchema.extend({
  mode: z.enum(['stack', 'queue']).optional(),
  items: z.union([bindingSchema, z.array(bindingSchema)]),
  action: z.enum(['push', 'pop', 'enqueue', 'dequeue', 'idle']).optional(),
  actionItem: bindingSchema.optional(),
  tones: z.array(visualToneSchema).optional(),
});

export const stackQueueSpecSchema = z.object({
  template: z.literal('stack-queue'),
  title: z.string().min(1),
  mode: z.enum(['stack', 'queue']).optional().default('stack'),
  steps: z.array(stackQueueStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 8: tree-graph ---
export const treeGraphNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  tone: visualToneSchema.optional(),
});

export const treeGraphStepSpecSchema = stepBaseSpecSchema.extend({
  activeNodeId: z.string().optional(),
  visitedNodeIds: z.array(z.string()).optional(),
  activeEdge: z.tuple([z.string(), z.string()]).optional(),
  tones: z.record(z.string(), visualToneSchema).optional(),
});

export const treeGraphSpecSchema = z.object({
  template: z.literal('tree-graph'),
  title: z.string().min(1),
  nodes: z.array(treeGraphNodeSchema).max(6),
  edges: z.array(z.tuple([z.string(), z.string()])),
  steps: z.array(treeGraphStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 9: bars ---
export const barsItemSpecSchema = z.object({
  label: z.string().min(1),
  value: bindingSchema,
  tone: visualToneSchema.optional(),
});

export const barsStepSpecSchema = stepBaseSpecSchema.extend({
  bars: z.array(barsItemSpecSchema).max(6),
  max: z.number().optional(),
});

export const barsSpecSchema = z.object({
  template: z.literal('bars'),
  title: z.string().min(1),
  steps: z.array(barsStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 10: sequence ---
export const sequenceMessageSpecSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  label: z.union([bindingSchema, z.string()]),
  tone: visualToneSchema.optional(),
});

export const sequenceStepSpecSchema = stepBaseSpecSchema.extend({
  messages: z.array(sequenceMessageSpecSchema),
  activeActor: z.string().optional(),
});

export const sequenceSpecSchema = z.object({
  template: z.literal('sequence'),
  title: z.string().min(1),
  actors: z.array(z.string().min(1)).min(2).max(4),
  steps: z.array(sequenceStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 11: states ---
export const stateNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  summary: z.string().optional(),
});

export const statesStepSpecSchema = stepBaseSpecSchema.extend({
  currentState: z.string().min(1),
  transition: z
    .object({
      from: z.string().min(1),
      to: z.string().min(1),
      label: z.union([bindingSchema, z.string()]).optional(),
    })
    .optional(),
  tone: visualToneSchema.optional(),
  summary: z.string().optional(),
  summaries: z.record(z.string(), z.string()).optional(),
});

export const statesSpecSchema = z.object({
  template: z.literal('states'),
  title: z.string().min(1),
  states: z.array(stateNodeSchema).min(2).max(5),
  steps: z.array(statesStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 12: component-tree ---
export const componentTreeNodeSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  props: z.record(z.string(), z.string()).optional(),
  state: z.record(z.string(), z.string()).optional(),
  tone: visualToneSchema.optional(),
});

export const componentTreeStepSpecSchema = stepBaseSpecSchema.extend({
  activeId: z.string().min(1).optional(),
  reRenderingIds: z.array(z.string()).optional(),
  propsPassed: z
    .object({
      from: z.string().min(1),
      to: z.string().min(1),
      propName: z.string().min(1),
      value: z.union([bindingSchema, z.string()]),
    })
    .optional(),
  eventFired: z
    .object({
      from: z.string().min(1),
      to: z.string().min(1),
      eventName: z.string().min(1),
    })
    .optional(),
  tone: visualToneSchema.optional(),
});

export const componentTreeSpecSchema = z.object({
  template: z.literal('component-tree'),
  title: z.string().min(1),
  nodes: z.array(componentTreeNodeSchema).min(1).max(6),
  steps: z.array(componentTreeStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 13: workflow ---
export const workflowStageNodeSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  subtext: z.string().optional(),
  tone: visualToneSchema.optional(),
  badge: z.string().optional(),
});

export const workflowStepSpecSchema = stepBaseSpecSchema.extend({
  activeStageId: z.string().min(1).optional(),
  statusBadge: z.union([bindingSchema, z.string()]).optional(),
  throughput: z.union([bindingSchema, z.string()]).optional(),
  tone: visualToneSchema.optional(),
});

export const workflowSpecSchema = z.object({
  template: z.literal('workflow'),
  title: z.string().min(1),
  stages: z.array(workflowStageNodeSchema).min(2).max(6),
  steps: z.array(workflowStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 14: wireframe ---
export const wireframeBoxSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  flex: z.string().optional(),
  tone: visualToneSchema.optional(),
});

export const wireframeStepSpecSchema = stepBaseSpecSchema.extend({
  layoutMode: z.enum(['flex-row', 'flex-col', 'box-model', 'grid']).optional(),
  justifyContent: z.string().optional(),
  alignItems: z.string().optional(),
  activeBoxId: z.string().min(1).optional(),
  tone: visualToneSchema.optional(),
});

export const wireframeSpecSchema = z.object({
  template: z.literal('wireframe'),
  title: z.string().min(1),
  boxes: z.array(wireframeBoxSchema).min(1).max(6),
  steps: z.array(wireframeStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 18: decision-flow ---
export const decisionNodeShapeSchema = z.enum(['start', 'end', 'process', 'decision', 'connector']);

export const decisionFlowNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  shape: decisionNodeShapeSchema.optional(),
  tappable: z.boolean().optional(),
  tone: visualToneSchema.optional(),
});

export const decisionFlowEdgeSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  label: z.string().optional(),
  isLoop: z.boolean().optional(),
});

export const decisionFlowStepSpecSchema = stepBaseSpecSchema.extend({
  activeNodeId: z.string().min(1).optional(),
  activeEdge: z.tuple([z.string(), z.string()]).optional(),
  visitedNodeIds: z.array(z.string()).optional(),
  values: z.record(z.string(), bindingSchema).optional(),
  tones: z.record(z.string(), visualToneSchema).optional(),
  branchLabel: z.union([bindingSchema, z.string()]).optional(),
  tone: visualToneSchema.optional(),
});

export const decisionFlowSpecSchema = z.object({
  template: z.literal('decision-flow'),
  title: z.string().min(1),
  nodes: z.array(decisionFlowNodeSchema).min(1).max(6),
  edges: z.array(decisionFlowEdgeSchema),
  steps: z.array(decisionFlowStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 19: architecture-map ---
export const architectureGroupSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  tone: visualToneSchema.optional(),
  tappable: z.boolean().optional(),
});

export const architectureNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  groupId: z.string().min(1).optional(),
  subtitle: z.string().optional(),
  badge: z.string().optional(),
  icon: z.string().optional(),
  tone: visualToneSchema.optional(),
  tappable: z.boolean().optional(),
});

export const architectureEdgeSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  label: z.string().optional(),
  dashed: z.boolean().optional(),
});

export const architectureMapStepSpecSchema = stepBaseSpecSchema.extend({
  activeNodeId: z.string().min(1).optional(),
  activeGroupId: z.string().min(1).optional(),
  activeEdge: z.tuple([z.string(), z.string()]).optional(),
  activeEdges: z.array(z.tuple([z.string(), z.string()])).optional(),
  values: z.record(z.string(), bindingSchema).optional(),
  badges: z.record(z.string(), z.union([bindingSchema, z.string()])).optional(),
  tones: z.record(z.string(), visualToneSchema).optional(),
  packetLabel: z.union([bindingSchema, z.string()]).optional(),
  tone: visualToneSchema.optional(),
});

export const architectureMapSpecSchema = z.object({
  template: z.literal('architecture-map'),
  title: z.string().min(1),
  groups: z.array(architectureGroupSchema).max(6),
  nodes: z.array(architectureNodeSchema).min(1).max(6),
  edges: z.array(architectureEdgeSchema),
  steps: z.array(architectureMapStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- Template 20: analogy-scene ---
export const analogySceneTypeSchema = z.enum([
  'family-tree',
  'kitchen-queue',
  'security-gate',
  'conveyor-belt',
  'locker-room',
  'traffic-router',
]);

export const analogySceneItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  role: z.string().optional(),
  parentId: z.string().optional(),
  value: z.string().optional(),
  tone: visualToneSchema.optional(),
  tappable: z.boolean().optional(),
});

export const analogySceneStepSpecSchema = stepBaseSpecSchema.extend({
  activeId: z.string().min(1).optional(),
  activeIds: z.array(z.string()).optional(),
  activePath: z.tuple([z.string(), z.string()]).optional(),
  callout: z.union([bindingSchema, z.string()]).optional(),
  calloutTargetId: z.string().min(1).optional(),
  values: z.record(z.string(), bindingSchema).optional(),
  tones: z.record(z.string(), visualToneSchema).optional(),
  statusBadge: z.union([bindingSchema, z.string()]).optional(),
  tone: visualToneSchema.optional(),
});

export const analogySceneSpecSchema = z.object({
  template: z.literal('analogy-scene'),
  title: z.string().min(1),
  sceneType: analogySceneTypeSchema,
  nodes: z.array(analogySceneItemSchema).max(6).optional(),
  actors: z.array(analogySceneItemSchema).max(6).optional(),
  slots: z.array(analogySceneItemSchema).max(6).optional(),
  edges: z.array(z.tuple([z.string(), z.string()])).optional(),
  steps: z.array(analogySceneStepSpecSchema).min(2).max(5),
  showSpaces: z.boolean().optional(),
});

// --- None Template ---
export const noneSpecSchema = z.object({
  template: z.literal('none'),
  reason: z.string().min(1),
});

// --- Combined Discriminated Union ---
export const visualSpecSchema = z.discriminatedUnion('template', [
  flowSpecSchema,
  boxesSpecSchema,
  tableSpecSchema,
  lettersSpecSchema,
  compareSpecSchema,
  cellsSpecSchema,
  stackQueueSpecSchema,
  treeGraphSpecSchema,
  barsSpecSchema,
  sequenceSpecSchema,
  statesSpecSchema,
  componentTreeSpecSchema,
  workflowSpecSchema,
  wireframeSpecSchema,
  decisionFlowSpecSchema,
  architectureMapSpecSchema,
  analogySceneSpecSchema,
  noneSpecSchema,
]);

// --- Day-File Schema (Plan C3 & C5 R1) ---
export const dayFileEntrySchema = z.object({
  partTitle: z.string().min(1),
  codeHash: z.string().min(1),
  spec: visualSpecSchema,
  filled: z.record(z.string(), z.unknown()),
});

export const lessonVisualDayFileSchema = z.object({
  schemaVersion: z.literal(1),
  prefix: z.string().min(1),
  day: z.number().int().positive(),
  promptSha: z.string().min(1),
  model: z.string().min(1),
  entries: z.array(dayFileEntrySchema).length(6),
});
