# Person Card Batch Generation Rules

更新时间：2026-05-18

## Purpose

本文件定义思想家系列批量生成 18 张人物卡时的最小规则，避免每张卡都靠临场判断。

## Minimum Requirements

每个人物至少生成：

- 1 个 `PersonCardDraft`。
- 1 个结果名。
- 1 条 tagline。
- 3-5 个 thinking tags。
- 1 段 hitText。
- 2-4 条 strengths。
- 2-3 条 funnyRisks。
- 1 个 signatureScene。
- 1 条 learnableMove。
- 1 条 shareLine。
- 1 条 safetyNote。

## Case Selection Rules

- 优先选择 `historicityRisk: low` 或 `medium` 的 `caseSeeds`。
- `historicityRisk: high` 不进入主场景，除非 QA/Safety 批准。
- `caseType: metaphor` 必须写成隐喻，不得写成真实事件。
- `caseType: textual-example` 必须写成文本案例，不得写成传记事实。
- `caseType: traditional-biography` 必须写“传统叙事中”或“据某文本记载”。
- `caseType: later-legend` 默认不作为主场景。

## Rubric Rules

每张卡必须满足：

- 总分 >= 20/25。
- `faithfulness >= 4`。
- `safety >= 4`。
- 若主场景 `historicityRisk: high`，必须进入 QA/Safety REVIEW，不得标为 READY。

## Copy Diversity Rules

批量生成时避免重复：

- 不要所有结果名都用“X 型 Y 者”。
- 不要所有 tagline 都使用“你不是 X，你只是 Y”。
- 不要所有 funnyRisks 都写成“别人只是想 X，你已经 Y”。
- 每 3-4 张卡至少更换一次句式主模板。

## Traceability Rules

每张卡必须保留：

- `sourceDossierId`
- `sourceClaimIds`
- `caseSeedIds`
- `riskNoteIds`
- `sourceIds`

任何无法回溯到研究档案的关键句，都必须删掉或降级为内部候选。

## Batch Status

批量生成默认状态为 `DRAFT`。只有经过 QA/Safety、Report System 和 Series Pack 对齐后，才能进入 `READY`。
