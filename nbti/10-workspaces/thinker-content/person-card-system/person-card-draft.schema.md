# Person Card Draft Contract

更新时间：2026-05-18

## Purpose

`PersonCardDraft` 是人物卡系统向 QA/Safety、Report System 和 Series Pack 交付的结构化草稿。它是用户可见内容的前一站，不等于最终上线文案。

## Shape

```ts
type PersonCardDraft = {
  id: string;
  personId: string;
  seriesId: string;
  status: "DRAFT" | "REVIEW" | "READY";
  updatedAt: string;

  display: {
    displayName: string;
    resultName: string;
    tagline: string;
    oneSentenceModel: string;
    thinkingTags: string[];
  };

  copy: {
    hitText: string;
    strengths: string[];
    funnyRisks: string[];
    signatureScene: {
      title: string;
      copy: string;
      caseSeedIds: string[];
      caseType: string;
      historicityRisk: "low" | "medium" | "high";
    };
    learnableMove: string;
    shareLine: string;
    safetyNote: string;
  };

  traceability: {
    sourceDossierId: string;
    sourceClaimIds: string[];
    caseSeedIds: string[];
    riskNoteIds: string[];
    sourceIds: string[];
  };

  generationMeta: {
    voiceProfileId: string;
    copyPatternIds: string[];
    rubricScores?: CopyRubricScores;
    reviewerNotes: string[];
  };
};

type CopyRubricScores = {
  resonance: 1 | 2 | 3 | 4 | 5;
  memorability: 1 | 2 | 3 | 4 | 5;
  faithfulness: 1 | 2 | 3 | 4 | 5;
  fun: 1 | 2 | 3 | 4 | 5;
  safety: 1 | 2 | 3 | 4 | 5;
};
```

## Field Rules

- `resultName` 应像“脑回路外号”，不是学术分类名。
- `tagline` 应短、可截图、可转发。
- `hitText` 先命中用户，再解释思维模型。
- `funnyRisks` 是轻吐槽，不是人格缺陷诊断。
- `signatureScene` 必须来自 `caseSeeds`，并保留 `caseType` 与 `historicityRisk`。
- `safetyNote` 必须包含娱乐测试、公开材料抽象、非心理诊断、非授权背书的口径。
- `traceability` 不得为空。
