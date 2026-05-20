# Handoff To Scoring

更新时间：2026-05-18  
状态：DRAFT

## What Quiz Design Provides

本阶段交付给 `scoring-system` 的不是评分代码，而是可实现的评分素材：

- 机器可读 POC 包：`machine-readable/thinkers-poc-weighted-pack.json`
- 维度列表：`dimension-candidates.md`
- 5 人初始 `PersonQuizProfile`
- POC 题库：`question-bank-poc.md`
- 权重规则：`option-weighting-rules.md`
- 回放矩阵：`replay-matrix-draft.md`
- 隐藏触发机制草案：`hidden-trigger-rules-draft.md`

## Expected Scoring Behavior

### 1. Dimension Score

根据用户选择累加 `dimensionWeights`，输出每个维度的归一化分数。建议先保留原始分和 0-100 分：

```ts
dimensionScoresRaw: Record<string, number>;
dimensionScores: Record<string, number>;
```

### 2. Person Similarity

首版建议同时使用两类信号：

- 选项直接人物权重累加。
- 用户维度形状与 `PersonQuizProfile.coreDimensions` 的距离。

两者比例待 scoring-system 实验，POC 可从 `directPersonWeight 60% + dimensionSimilarity 40%` 开始。

### 3. Confidence

输出：

- `primaryPersonId`
- `secondaryPersonIds`
- `top1Score`
- `top2Score`
- `margin`
- `lowConfidenceReason?`

当 `margin` 低于阈值，进入 tie-breaker。

### 4. Explanation

根据被选选项的 `explanationKeys` 汇总，输出 `explanationKeys` 给报告系统。

## Tie-Breaker Needs

当前 POC 已识别两组容易混淆：

- `socrates` vs `plato`：定义追问 vs 理想建模。
- `marx` vs `nietzsche`：结构来源 vs 价值来源。

后续题库需要为每组相邻人物至少准备 1 道 tie-breaker。

## Open Questions For Scoring

- 维度相似度是否用欧氏距离、余弦相似，还是简单差值？
- `dimensionWeights` 和 `personWeights` 的比例如何设置？
- 低置信结果是否允许展示“双结果”或“混合型”？
- 隐藏触发是在常规评分前、评分后，还是并行计算？
- 如何控制隐藏触发率并回放验证？

## Acceptance For POC

- scoring-system 的 `fixtures/thinkers-poc.js` 应与 `machine-readable/thinkers-poc-weighted-pack.json` 对齐，避免继续依赖 `poc.synthetic-weight`。
- 5 条典型 replay path 均命中预期人物。
- 2 条 mixed path 能触发低置信或 tie-breaker。
- 每个 POC 问题至少产生 1 个 explanation key。
- scoring 输出能被 report-system 解释，不只是返回人物 ID。
