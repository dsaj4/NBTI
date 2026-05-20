# ADR-007: Add ThinkingProfile Before Series Pack Authority Migration

## Status

ACCEPTED

## Context

ADR-006 已确定：NBti 运行链路最终应采用 versioned `SeriesPack` 作为唯一权威内容制品。

但在直接改造权威包之前，当前 POC 仍存在一个更上游的设计缺口：人物内容、题目设计、评分画像、报告解释和图片素材之间缺少一个稳定的“可测思维画像”中间层。

当前链路中：

- `research-pipeline` 输出人物材料和来源。
- `thinker-content` 输出人物卡与场景卡。
- `quiz-design` 输出题目、维度和权重。
- `scoring-system` 输出匹配分数和解释 key。
- `report-system` 输出用户报告。
- `image-asset-system` 输出视觉素材 brief/prompt。

这些系统都已能工作，但它们之间的共享对象还不够锋利。若直接把现有材料打包进 `SeriesPack`，可能只是把散落 fixture 放进同一个目录，并没有解决“这个人物到底如何被测量、如何被区分、如何被解释”的核心一致性问题。

因此，权威包改造前需要先增加一层 `ThinkingProfile`。

## Decision

在执行 ADR-006 的 `SeriesPack` 权威包改造之前，先设计并回填 `ThinkingProfile` 中间契约。

`ThinkingProfile` 是思想家/公众人物从“内容文案”转化为“可测思维画像”的中间制品。它不是用户可见报告，也不是评分结果，而是连接人物内容、题目、评分、报告和视觉的设计源。

初始草案：

```ts
type ThinkingProfile = {
  personId: string;
  seriesId: string;
  resultName: string;
  coreMoves: string[];
  distinguishingMoves: string[];
  antiPatterns: string[];
  dimensionTargets: Record<string, number>;
  quizSeeds: string[];
  reportSeeds: string[];
  visualSeeds: string[];
  riskNotes: string[];
  sourceClaimIds: string[];
  status: "DRAFT" | "REVIEW" | "READY";
};
```

各系统分工调整为：

- `research-pipeline` 提供 `sourceClaimIds`、`caseSeeds`、`thinkingMoves` 和 `riskNotes`。
- `thinker-content` 基于研究档案产出人物卡，同时补出 `ThinkingProfile`。
- `quiz-design` 用 `ThinkingProfile.distinguishingMoves`、`antiPatterns`、`dimensionTargets` 和 `quizSeeds` 校验题目区分度。
- `scoring-system` 用 `ThinkingProfile.dimensionTargets` 和 `antiPatterns` 校验人物权重与低置信边界。
- `report-system` 用 `ThinkingProfile.coreMoves`、`reportSeeds` 和 `riskNotes` 约束报告解释。
- `image-asset-system` 用 `ThinkingProfile.visualSeeds` 和 `riskNotes` 生成图片 brief/prompt。
- `qa-safety` 用 `riskNotes` 和 `sourceClaimIds` 审核用户可见表达。

权威包改造顺序调整为：

1. 定义 `ThinkingProfile` 契约草案。
2. 为 5 人 POC 回填 `ThinkingProfile`。
3. 用 `ThinkingProfile` 校验现有题库、评分 fixture、报告 fixture 和图片 brief。
4. 修正不一致项。
5. 再执行 ADR-006，将 POC 内容收敛为 versioned `thinkers-poc` `SeriesPack`。

## Consequences

### Positive

- 避免直接打包散落 fixture，先解决人物可测性的一致性。
- 让题目设计从“有趣题库”升级为“可区分性设计”。
- 让评分系统拥有更明确的人物画像依据，而不只是权重表。
- 让报告解释可以追溯到人物的核心思维动作。
- 让图片素材服务“视觉解释”，而不是只做漂亮图。
- 为正式 12+6 扩展提供更稳的批量生产单元。

### Negative

- 会推迟 ADR-006 的权威包改造。
- 每个人物需要多维护一个中间画像文件。
- POC 中已写好的题库/评分/报告可能需要反向调整。

### Neutral

- `ThinkingProfile` 初期可以作为 DRAFT 设计契约，不必立刻成为 runtime 必读字段。
- 当 `SeriesPack` 稳定后，`ThinkingProfile` 可作为 `people[].thinkingProfile` 内嵌，或作为独立上游文件被编译进包。
- 5 人 POC 是最合适的试点，不应直接在 18 人全量上试错。

## Implementation Notes

建议新增：

- `nbti/20-contracts/thinking-profile.schema.md`
- `nbti/10-workspaces/thinker-content/thinking-profiles/`
- `nbti/10-workspaces/orchestrator/thinking-profile-rollout.md`

建议先回填 5 人：

- `socrates`
- `laozi`
- `plato`
- `marx`
- `nietzsche`

每个 profile 至少要回答：

- 这个人物最核心的 2-3 个思维动作是什么？
- 他和其他 POC 人物最不同的地方是什么？
- 哪些回答不应该匹配到他？
- 哪些题目场景最能测出他？
- 报告解释可以说什么，不能说什么？
- 视觉上应该呈现哪类思维状态，而不是哪类肖像误导？

## References

- `nbti/00-governance/adr/ADR-006-versioned-series-pack-authority.md`
- `nbti/00-governance/status/system-check-2026-05-19.md`
- `nbti/10-workspaces/thinker-content/person-card-system/`
- `nbti/10-workspaces/quiz-design/machine-readable/thinkers-poc-weighted-pack.json`
- `nbti/10-workspaces/scoring-system/src/scoring.js`
- `nbti/10-workspaces/report-system/src/report.js`
- `nbti/10-workspaces/image-asset-system/image-asset.schema.md`

