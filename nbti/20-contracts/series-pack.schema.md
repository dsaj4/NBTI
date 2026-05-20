# Series Pack Contract Draft

更新时间：2026-05-19  
状态：DRAFT  
权威位置：`nbti/20-contracts/series-pack.schema.md`

## Purpose

`SeriesPack` 是 NBti 运行链路的权威内容包契约。它把研究、人物卡、题库、评分配置、报告文案、图片 brief、安全规则和回放样例收敛为同一个可版本化制品。

运行时系统只应消费 `SeriesPack`，不应直接读取各 workspace 的草稿、handoff 文档或 POC fixture。

## Authority Rules

- `30-series-packs/{seriesId}/series-pack.json` 是某个系列进入运行链路的唯一权威数据源。
- `research-pipeline`、`thinker-content`、`quiz-design`、`report-system`、`image-asset-system` 的产物是 `SeriesPack` 的上游来源，不是运行时权威。
- `scoring-system` 不维护独立题库 fixture；它只消费 `SeriesPack + answers`。
- `report-system` 不维护独立人物卡 fixture；它只消费 `SeriesPack + ScoreResult`。
- `image-asset-system` 不改变报告含义；它只消费 `SeriesPack` 中的 `imageAssetBriefs` 或由 `ReportPayload` 派生的 brief。
- 同一个 `seriesId + version + answers` 必须得到可回放的同一个 `ScoreResult`。

## Top-Level Shape

```ts
type SeriesPack = {
  id: string;
  version: string;
  status: "DRAFT" | "REVIEW" | "READY" | "LIVE" | "PAUSED" | "RETIRED";
  authority: "series-pack";

  metadata: SeriesMetadata;
  build: SeriesPackBuild;
  sourceRefs: SourceRef[];

  thinkingProfiles: ThinkingProfile[];
  people: PersonProfile[];
  hiddenPeople: PersonProfile[];
  dimensions: QuizDimension[];
  questions: QuizQuestion[];
  hiddenTriggerRules: HiddenTriggerRule[];

  scoring: ScoringConfig;
  replayPersonas: ReplayPersona[];

  personCards: PersonCardDraft[];
  reportCopyMap: ReportCopyMap;
  imageAssetBriefs: ImageAssetBrief[];

  safety: SeriesSafetyPolicy;
  analyticsEvents: AnalyticsEventSpec[];
};
```

## Supporting Types

```ts
type SeriesMetadata = {
  title: string;
  subtitle?: string;
  audience: string;
  description: string;
  entrySurface: "homepage-current-series" | "campaign" | "internal-preview";
  visionTreeUrl: string;
  defaultLocale: "zh-CN";
};

type SeriesPackBuild = {
  buildId: string;
  builtAt: string;
  builderVersion: string;
  contentHash: string;
  validationStatus: "NOT_RUN" | "PASS" | "WARN" | "FAIL";
  warnings: string[];
  blockers: string[];
};

type SourceRef = {
  workspace:
    | "research-pipeline"
    | "thinker-content"
    | "quiz-design"
    | "scoring-system"
    | "report-system"
    | "image-asset-system"
    | "qa-safety"
    | "orchestrator";
  path: string;
  status: "DRAFT" | "REVIEW" | "READY";
  role:
    | "research-dossier"
    | "thinking-profile"
    | "person-card"
    | "quiz-pack"
    | "scoring-config"
    | "report-copy"
    | "image-brief"
    | "safety-policy"
    | "validation-report";
  contentHash?: string;
};

type PersonProfile = {
  personId: string;
  seriesId: string;
  thinkingProfileId: string;
  resultName: string;
  resultKind: "regular" | "hidden";
  coreDimensions: Record<string, -2 | -1 | 0 | 1 | 2>;
  signatureMoves: string[];
  sourceDossierId: string;
  sourceClaimIds: string[];
  riskNoteIds: string[];
};

type ScoringConfig = {
  scoringVersion: string;
  directWeight: number;
  dimensionWeight: number;
  lowConfidenceMarginThreshold: number;
  strongTieMarginThreshold: number;
  hiddenStrongRegularMargin: number;
  hiddenStrongRuleConfidence: number;
  hiddenThresholdTolerance: number;
};

type SeriesSafetyPolicy = {
  disclaimers: string[];
  forbiddenClaims: string[];
  requiredCopyRules: string[];
  allowSyntheticPocClaims: boolean;
  qaRequiredBeforeLive: boolean;
};

type AnalyticsEventSpec = {
  eventName: string;
  triggerSurface: string;
  requiredFields: string[];
  forbiddenFields: string[];
};
```

`ThinkingProfile` 使用 `20-contracts/thinking-profile.schema.md`。`QuizDimension`、`QuizQuestion`、`HiddenTriggerRule`、`ReplayPersona`、`PersonCardDraft`、`ReportCopyMap`、`ImageAssetBrief` 沿用已有 workspace 契约，后续稳定后提升到 `20-contracts`。

## Required Validation

### Schema Gate

- 顶层字段完整。
- 所有数组字段存在，空数组也必须显式声明。
- `id`、`version`、`authority` 必须存在。
- `status: READY | LIVE` 时 `build.validationStatus` 必须为 `PASS` 或经过总控明确放行。

### Identity Gate

- `people[].personId` 与 `hiddenPeople[].personId` 全局唯一。
- `thinkingProfiles[].personId` 必须覆盖所有 `people[].personId`。
- `people[].thinkingProfileId` 必须存在于 `thinkingProfiles[].id`。
- 所有 `seriesId` 必须等于顶层 `id`。
- `questions[].id` 唯一。
- 同一题内 `options[].id` 唯一。
- 所有 `dimensionWeights` key 必须存在于 `dimensions[].id`。
- 所有 `personWeights` key 必须存在于 `people[].personId`，隐藏人物不能通过常规 `personWeights` 直接加分。

### Traceability Gate

- `PersonProfile.sourceClaimIds` 不得为空。
- `ThinkingProfile.traceability.sourceClaimIds` 不得为空。
- `QuizOption.sourceClaimIds` 不得为空。
- `PersonCardDraft.traceability.sourceClaimIds` 不得为空。
- `ReportCopyMap.explanationFragments[*].sourceClaimIds` 不得为空。
- `ImageAssetBrief.traceability` 必须能追溯到人物、场景或风险说明。
- `poc.synthetic-weight` 只允许出现在 `DRAFT`，不得进入 `READY` 或 `LIVE`。

### Scoring Replay Gate

- 每个 regular person 至少有 1 条 stable replay persona。
- stable replay 的预期结果必须能回到对应 `ThinkingProfile.measurement.dimensionTargets` 和 `coreMoves`。
- 每组关键边界结果至少有 1 条 boundary replay persona。
- stable replay 的 `expectedTop3[0]` 必须等于 `intendedResultPersonId`。
- boundary replay 必须输出预期 `tieBreakerGroupId` 或低置信标记。
- hidden replay 在隐藏人物启用后必须覆盖每条 `hiddenTriggerRule`。

### Report Gate

- 每个 `people + hiddenPeople` 都必须有对应 `personCards`。
- 每个 `people + hiddenPeople` 都必须有对应 `thinkingProfiles`。
- `ScoreResult.explanationKeys` 可能出现的 key 必须存在于 `reportCopyMap.explanationFragments`，否则只能进入 `DRAFT/REVIEW`。
- `ScoreResult.explanationKeys` 也应存在于对应 `ThinkingProfile.measurement.expectedExplanationKeys` 或 `reportSeeds.explanationKey`。
- 每个人物卡必须有 `safetyNote`、`signatureScene`、`learnableMove`、`shareLine`。
- `reportCopyMap.dimensionFragments` 必须覆盖所有 `dimensions`。

### Asset Gate

- 每个可分享结果至少有一个 `result-share-card` 或可派生 brief。
- 每个 `ImageAssetBrief.seriesId/version` 必须匹配顶层包。
- `forbiddenText` 必须包含心理诊断、授权背书、真实内心等风险词。
- `status: READY` 的图片 brief 不得引用未通过 QA 的人物卡或场景。

## Runtime Consumption Contract

```ts
scoreAnswers(seriesPack: SeriesPack, answers: AnswerMap): ScoreResult

generateReportPayload(input: {
  seriesPack: SeriesPack;
  scoreResult: ScoreResult;
  options?: ReportOptions;
}): ReportPayload
```

运行时推荐保存：

```ts
type RunRecord = {
  runId: string;
  seriesId: string;
  seriesVersion: string;
  seriesContentHash: string;
  answers: Record<string, string>;
  scoreResult: ScoreResult;
  reportPayloadId: string;
  createdAt: string;
};
```

## Open Questions

- `ReportCopyMap` 是完全内嵌在 `SeriesPack`，还是允许拆为 `report-copy-map.json` 后由 manifest 引用。
- 图片最终文件是否进入 `SeriesPack`，还是只进入 asset manifest。
- `READY` 包是否允许保留 `DRAFT` 状态图片 brief，供内部预览但不进入用户可见分享链路。
