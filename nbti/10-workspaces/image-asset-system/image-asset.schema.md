# Image Asset Contract Draft

更新时间：2026-05-18  
状态：DRAFT

## Purpose

`ImageAssetBrief` 是图片素材生成系统向前端、报告系统、增长运营和 QA/Safety 交付的共享契约。它描述一张图片“应该生成什么、用于哪里、能否发布、如何追溯”，不是最终图片文件本身。

## Types

```ts
type ImageAssetType =
  | "result-share-card"
  | "person-card-portrait"
  | "report-scene-card"
  | "og-image"
  | "series-entry-visual";

type UsageSurface =
  | "report-page"
  | "share-card"
  | "open-graph"
  | "homepage-series-entry"
  | "growth-campaign";

type ImageAssetBrief = {
  id: string;
  seriesId: string;
  seriesVersion: string;
  assetType: ImageAssetType;
  usageSurface: UsageSurface;
  status: "DRAFT" | "REVIEW" | "READY";

  subject: {
    personId?: string;
    displayName?: string;
    resultName?: string;
    tagline?: string;
    thinkingTags: string[];
    thinkingMove: string;
    isHiddenResult?: boolean;
  };

  layout: {
    size: "1:1" | "4:5" | "9:16" | "16:9" | "1200x630";
    composition: "hero-card" | "portrait-card" | "scene-card" | "og-banner" | "series-grid";
    textDensity: "none" | "low" | "medium";
    requiredText: string[];
    forbiddenText: string[];
  };

  styleProfile: {
    visualFamily: "sbti-inspired-internet-card";
    colorMode: "light" | "dark" | "gradient";
    accentPalette: string[];
    texture: "clean-digital" | "soft-grain" | "paper-card" | "glossy-ui";
    illustrationMode: "symbolic-portrait" | "abstract-scene" | "card-ui" | "mixed";
    humorLevel: 1 | 2 | 3 | 4 | 5;
  };

  prompt: {
    positive: string;
    negative: string[];
    modelNotes: string[];
  };

  safety: {
    publicDomainMode: boolean;
    noModernPortrait: boolean;
    noAuthorizationImplication: boolean;
    noPsychDiagnosis: boolean;
    riskLevel: "low" | "medium" | "high";
    qaNotes: string[];
  };

  traceability: {
    sourceDossierId?: string;
    sourceClaimIds: string[];
    caseSeedIds: string[];
    riskNoteIds: string[];
  };
};
```

## Field Rules

- `requiredText` 必须短，优先不超过 3 个文本块：结果名、人物名、短 tagline。
- `forbiddenText` 必须包含“心理诊断”“授权”“真实内心”等风险概念的具体禁写词。
- `person-card-portrait` 默认使用象征化人物视觉，不生成现代真人照片式肖像。
- `report-scene-card` 必须带 `caseSeedIds`，并遵守 `caseType` 风险规则。
- `og-image` 必须优先可读性，不堆细节。
- `status: READY` 前必须通过 `asset-rubric.md` 和 `risk-rules.md`。
