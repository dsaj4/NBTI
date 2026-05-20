# Thinking Profile Contract Draft

更新时间：2026-05-19  
状态：DRAFT  
权威位置：`nbti/20-contracts/thinking-profile.schema.md`

## Purpose

`ThinkingProfile` 是 NBti 在人物研究和运行内容包之间增加的“可测思维画像”契约。

它把一个思想家/公众人物从“可读人物内容”转化为“可被题目测量、可被评分校准、可被报告解释、可被视觉表达”的中间制品。它不是用户报告，不是心理诊断，也不是人物真实内心推断。

`ThinkingProfile` 应在 `SeriesPack` 权威包改造前先落地，并作为后续 `SeriesPack.people[].thinkingProfile` 或 `SeriesPack.thinkingProfiles[]` 的来源。

## Authority Rules

- `ThinkingProfile` 由 `thinker-content` 基于 `PersonResearchDossier` 和 `PersonCardDraft` 维护。
- `quiz-design` 使用它验证题目是否真的测到了人物差异。
- `scoring-system` 使用它校验 `coreDimensions`、`personWeights` 和低置信边界。
- `report-system` 使用它约束解释片段，不直接从人物标签自由发挥。
- `image-asset-system` 使用它生成视觉 brief，不用写实肖像替代思维状态。
- `qa-safety` 使用它审核风险边界和可追溯性。

## Top-Level Shape

```ts
type ThinkingProfile = {
  id: string;
  personId: string;
  seriesId: string;
  status: "DRAFT" | "REVIEW" | "READY";
  updatedAt: string;

  display: {
    displayName: string;
    resultName: string;
    oneLineProfile: string;
  };

  measurement: {
    dimensionTargets: Record<string, -2 | -1 | 0 | 1 | 2>;
    primaryDimensionIds: string[];
    secondaryDimensionIds: string[];
    expectedExplanationKeys: string[];
    confusableWithPersonIds: string[];
  };

  coreMoves: ThinkingMove[];
  distinguishingMoves: DistinguishingMove[];
  antiPatterns: AntiPattern[];
  quizSeeds: QuizSeed[];
  reportSeeds: ReportSeed[];
  visualSeeds: VisualSeed[];
  riskNotes: ThinkingRiskNote[];

  traceability: {
    sourceDossierId: string;
    sourcePersonCardId: string;
    sourceClaimIds: string[];
    caseSeedIds: string[];
    riskNoteIds: string[];
    sourceIds: string[];
  };

  quality: {
    coverageNotes: string[];
    openQuestions: string[];
  };
};
```

## Supporting Types

```ts
type ThinkingMove = {
  id: string;
  label: string;
  description: string;
  measurementSignal: string;
  reportLanguage: string;
  sourceClaimIds: string[];
};

type DistinguishingMove = {
  id: string;
  label: string;
  differentiatesFromPersonIds: string[];
  description: string;
  scoringSignal: string;
  sourceClaimIds: string[];
};

type AntiPattern = {
  id: string;
  label: string;
  description: string;
  shouldReduceMatchForPersonIds?: string[];
  expectedDimensionDirection?: Record<string, "low" | "mid" | "high">;
  sourceClaimIds: string[];
};

type QuizSeed = {
  id: string;
  conflict: string;
  expectedChoicePattern: string;
  avoidChoicePattern: string;
  targetDimensionIds: string[];
  differentiatesFromPersonIds: string[];
  sourceClaimIds: string[];
  caseSeedIds: string[];
};

type ReportSeed = {
  id: string;
  explanationKey: string;
  userFacingClaim: string;
  allowedLanguage: string[];
  forbiddenLanguage: string[];
  sourceClaimIds: string[];
};

type VisualSeed = {
  id: string;
  visualIntent: string;
  symbols: string[];
  compositionHints: string[];
  avoidVisuals: string[];
  sourceClaimIds: string[];
  riskNoteIds: string[];
};

type ThinkingRiskNote = {
  id: string;
  riskLevel: "low" | "medium" | "high";
  risk: string;
  mitigation: string;
  appliesTo: Array<"quiz" | "scoring" | "report" | "image" | "share">;
};
```

## Field Rules

- `dimensionTargets` 必须使用同一系列题库里的 `dimensionId`。
- `primaryDimensionIds` 表示最能区分这个人物的 1-3 条维度。
- `expectedExplanationKeys` 必须能映射到 `ReportCopyMap.explanationFragments`。
- `coreMoves` 描述这个人物的正向思维动作，不写成性格标签。
- `distinguishingMoves` 必须说明与哪些 POC 人物区分。
- `antiPatterns` 描述“不应该命中该人物”的回答模式，用于题目和评分校准。
- `quizSeeds` 是题目设计种子，不是最终题干。
- `reportSeeds` 是解释边界，不是完整报告文案。
- `visualSeeds` 描述思维状态的视觉化方式，不得暗示人物授权或生成现代写实肖像。
- `riskNotes` 必须覆盖心理诊断、真实内心、授权背书、政治/价值误读等风险。
- `sourceClaimIds` 不得为空；若是 POC 临时推断，必须标为 `DRAFT` 并在 `quality.openQuestions` 说明。

## Validation Gates

### Profile Completeness Gate

- 每个 POC regular person 必须有一个 `ThinkingProfile`。
- `dimensionTargets` 覆盖所有当前 POC 维度。
- 至少 2 个 `coreMoves`。
- 至少 2 个 `distinguishingMoves`。
- 至少 2 个 `antiPatterns`。
- 至少 2 个 `quizSeeds`。
- 至少 2 个 `reportSeeds`。
- 至少 1 个 `visualSeed`。
- 至少 1 个 `riskNote`。

### Cross-System Alignment Gate

- `quiz-design` 的每个高权重人物选项应能对应一个 `coreMove` 或 `distinguishingMove`。
- `scoring-system` 的 `coreDimensions` 应与 `dimensionTargets` 一致。
- `report-system` 的 explanation key 应存在于 `expectedExplanationKeys` 或 `reportSeeds.explanationKey`。
- `image-asset-system` 的 `thinkingMove` 和 `thinkingTags` 应能回到 `coreMoves` 或 `visualSeeds`。

### Safety Gate

- 不得把用户描述为“就是某人物”。
- 不得推断人物真实内心。
- 不得暗示人物本人授权、认可或参与。
- 不得把思维画像写成心理诊断、人格诊断或能力优劣。
- 高风险人物或政治敏感人物必须有专门 `riskNotes`。

## Runtime Relationship

首轮 `ThinkingProfile` 可以作为上游设计制品，不要求 runtime 直接读取。

进入 `SeriesPack` 后推荐两种形态二选一：

```ts
type SeriesPack = {
  thinkingProfiles: ThinkingProfile[];
  people: Array<PersonProfile & { thinkingProfileId: string }>;
};
```

或：

```ts
type PersonProfile = {
  personId: string;
  thinkingProfile: ThinkingProfile;
};
```

POC 阶段推荐第一种，便于独立校验与 diff。

## Open Questions

- `ThinkingProfile` 是否应有独立版本号，还是随 `SeriesPack.version` 一起冻结。
- hidden people 是否先使用同一契约，还是增加 `hiddenTriggerProfile` 子类型。
- `antiPatterns` 是否进入评分负权重，还是仅用于 QA/replay 校验。
