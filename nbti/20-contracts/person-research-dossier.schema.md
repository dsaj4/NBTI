# Person Research Dossier Contract

更新时间：2026-05-18

## Purpose

`PersonResearchDossier` 是研究流水线向下游工作区交付人物材料的共享契约。它不是用户可见报告，也不是人物真实心理判断，而是基于公开材料整理出的可追溯、可区分、可转译的研究档案。

## Consumers

- `thinker-content`：生成人物卡、场景卡、标签和风险备注。
- `quiz-design`：设计题目场景、选项分歧、隐藏触发创意。
- `report-system`：通过人物卡和场景卡获得报告素材。
- `qa-safety`：审核风险、引用、版权和免责声明。

## Shape

```ts
type PersonResearchDossier = {
  id: string;
  seriesId: string;
  status: "DRAFT" | "REVIEW" | "READY";
  updatedAt: string;

  person: {
    displayName: string;
    originalName?: string;
    aliases?: string[];
    era?: string;
    domainTags: string[];
    publicDomainNotes?: string;
  };

  researchScope: {
    purpose: string[];
    materialMode: "PUBLIC_WEB" | "LOCAL_FIRST" | "LOCAL_ONLY";
    downstreamConsumers: Array<"thinker-content" | "quiz-design" | "report-system" | "qa-safety">;
    knownLimitations: string[];
  };

  sourceSummary: {
    totalSources: number;
    primarySources: number;
    authoritativeSecondarySources: number;
    ordinarySecondarySources: number;
    weakOrExcludedSources: string[];
    coverageNotes: string[];
  };

  coreConcepts: ResearchClaim[];
  thinkingMoves: ResearchClaim[];
  decisionHeuristics: ResearchClaim[];
  antiPatterns: ResearchClaim[];
  typicalScenarios: ScenarioSeed[];
  caseSeeds: CaseSeed[];
  differentiationPoints: DifferentiationPoint[];
  translationHooks: TranslationHook[];
  quizSeeds: QuizSeed[];
  cardSeeds: CardSeed[];
  riskNotes: RiskNote[];
  sources: ResearchSource[];
  qualityGate: QualityGate;
};

type ResearchClaim = {
  id: string;
  label: string;
  summary: string;
  evidenceSourceIds: string[];
  confidence: "high" | "medium" | "low";
  validation: {
    traceable: boolean;
    distinctive: boolean;
    translatable: boolean;
    lowRisk: boolean;
  };
  notes?: string;
};

type ScenarioSeed = {
  id: string;
  title: string;
  situation: string;
  thinkingPattern: string;
  usefulFor: Array<"card" | "quiz" | "report">;
  evidenceSourceIds: string[];
  riskLevel: "low" | "medium" | "high";
};

type CaseSeed = {
  id: string;
  title: string;
  caseType: "verified-history" | "traditional-biography" | "textual-example" | "metaphor" | "public-decision" | "later-legend";
  historicityRisk: "low" | "medium" | "high";
  historicalContext: string;
  constraints: string[];
  keyChoiceOrResponse: string;
  consequence: string;
  usableAsQuestionStem: boolean;
  rewriteBoundary: string;
  usefulFor: Array<"card" | "quiz" | "report" | "safety">;
  evidenceSourceIds: string[];
  confidence: "high" | "medium" | "low";
  riskLevel: "low" | "medium" | "high";
};

type DifferentiationPoint = {
  id: string;
  comparedWith?: string[];
  contrast: string;
  usefulForQuiz: boolean;
  evidenceSourceIds: string[];
};

type TranslationHook = {
  id: string;
  hook: string;
  target: "person-card-title" | "thinking-tag" | "scene-card" | "share-copy" | "quiz-option";
  sourceClaimIds: string[];
};

type QuizSeed = {
  id: string;
  conflict: string;
  caseSeedIds?: string[];
  optionPattern: string;
  differentiatesFrom: string[];
  sourceClaimIds: string[];
};

type CardSeed = {
  id: string;
  candidateTitle: string;
  candidateTags: string[];
  oneSentenceModel: string;
  sourceClaimIds: string[];
};

type RiskNote = {
  id: string;
  category: "diagnosis" | "overclaim" | "authorization" | "copyright" | "political" | "religious" | "controversy" | "source-gap";
  note: string;
  mitigation: string;
  severity: "low" | "medium" | "high";
  sourceIds?: string[];
};

type ResearchSource = {
  id: string;
  title: string;
  url?: string;
  bibliographicNote?: string;
  sourceType: "primary" | "authoritative-secondary" | "ordinary-secondary" | "inference" | "excluded";
  credibility: "high" | "medium" | "low";
  usedFor: Array<"card" | "quiz" | "report" | "safety" | "background">;
  notes?: string;
};

type QualityGate = {
  sourceCountOk: boolean;
  primaryOrAuthoritativeOk: boolean;
  factInferenceSeparated: boolean;
  supportsPersonCard: boolean;
  supportsQuizSeeds: boolean;
  supportsCaseQuestionStem: boolean;
  hasRiskNotes: boolean;
  reviewerNotes: string[];
};
```

## Rules

- `status: READY` 只能表示研究档案可交给下游工作区，不表示用户可见内容可发布。
- `ResearchClaim` 必须通过 `traceable` 才能进入人物卡或题目设计主素材。
- `lowRisk: false` 的内容只能进入风险备注或内部讨论，不得直接进入用户可见结果。
- `sourceType: inference` 必须明确标注，不能伪装成事实。
- `CaseSeed` 必须记录 `caseType` 和 `historicityRisk`，区分可验证历史事件、传统传记、文本案例、文本隐喻、公共决策和后世传说。
- `CaseSeed` 必须记录约束、关键选择/回应、后果和改写边界，不能只写“某某曾经做过某事”。
- `usableAsQuestionStem: true` 的案例必须至少有一个 high 或 medium 可信来源支持；`historicityRisk: high` 的案例进入用户可见题干前必须经过 QA/Safety 改写。
- 任何下游生成物如果引用本档案，都应保留 `sourceClaimIds` 或 `evidenceSourceIds`，便于 QA 回溯。
