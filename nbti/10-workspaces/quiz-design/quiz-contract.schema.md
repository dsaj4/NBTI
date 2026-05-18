# Quiz Design Contract Draft

更新时间：2026-05-18  
状态：DRAFT

## Purpose

本契约定义 `quiz-design` 向 `scoring-system`、`series-pack`、`report-system` 和 `qa-safety` 交付的题目设计数据形状。字段名称为草案，后续应与 `20-contracts/series-pack.schema.md` 对齐。

## Types

```ts
type QuizDimension = {
  id: string;
  label: string;
  description: string;
  lowPole: string;
  highPole: string;
  sourcePersonIds: string[];
  sourceClaimIds: string[];
  notes?: string;
};

type PersonQuizProfile = {
  personId: string;
  seriesId: string;
  resultName: string;
  coreDimensions: Record<string, number>; // -2..+2, not final normalized score
  signatureMoves: string[];
  contrastPersonIds: string[];
  requiredQuestionCoverage: string[];
  sourceDossierId: string;
  sourceClaimIds: string[];
  riskNoteIds: string[];
};

type QuestionBlueprint = {
  id: string;
  seriesId: string;
  status: "DRAFT" | "REVIEW" | "READY";
  purpose: "dimension" | "person-differentiation" | "hidden-trigger" | "tie-breaker";
  targetDimensions: string[];
  differentiatesPersonIds: string[];
  sourceDossierIds: string[];
  caseSeedIds?: string[];
  riskLevel: "low" | "medium" | "high";
  qaNotes: string[];
};

type QuizQuestion = QuestionBlueprint & {
  prompt: string;
  promptMode: "modern-scenario" | "case-inspired" | "abstract-choice";
  options: QuizOption[];
};

type QuizOption = {
  id: string;
  label: string;
  dimensionWeights: Record<string, -2 | -1 | 0 | 1 | 2>;
  personWeights: Record<string, -2 | -1 | 0 | 1 | 2>;
  explanationKeys: string[];
  sourceClaimIds: string[];
  riskNoteIds?: string[];
};

type HiddenTriggerRuleDraft = {
  id: string;
  hiddenPersonId: string;
  status: "IDEA" | "DRAFT" | "REVIEW";
  conditions: HiddenTriggerCondition[];
  minConfidence: number;
  explanation: string;
  sourceClaimIds: string[];
  qaNotes: string[];
};

type HiddenTriggerCondition = {
  type: "dimension-threshold" | "option-combo" | "contrast-pattern" | "tie-breaker-answer";
  expression: string;
};

type ReplayPersona = {
  id: string;
  label: string;
  intendedResultPersonId: string;
  answers: Record<string, string>;
  expectedTop3: string[];
  expectedDimensionShape: Record<string, "low" | "mid" | "high">;
  expectedTriggeredRuleIds?: string[];
  notes: string;
};
```

## Field Rules

- `dimensionWeights` 描述用户思维画像，不应只为某个人物硬加分。
- `personWeights` 描述人物相似度，可比 `dimensionWeights` 更稀疏。
- 每个选项最多给 2 个 `personId` 强加分，避免一个选项同时像所有人。
- `sourceClaimIds` 不能为空；如果选项是综合推断，必须至少能回溯到一个 `thinkingMove` 或 `differentiationPoint`。
- `riskLevel: high` 的题目不能进入 `READY`，除非 QA/Safety 明确批准。
- `caseSeedIds` 存在时，题干必须遵守 `caseType` 和 `historicityRisk` 规则。
