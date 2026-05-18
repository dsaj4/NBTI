# Option Weighting Rules

更新时间：2026-05-18  
状态：DRAFT

## Purpose

选项权重用于把用户答案转成两类信号：

- `dimensionWeights`：用户在思维维度上的倾向。
- `personWeights`：用户与某个人物思维动作的相似度。

首版权重必须简单、可解释、可回放。不要为了“更准”引入难以审核的小数权重。

## Scale

| 权重 | 含义 |
|---:|---|
| `2` | 强命中 |
| `1` | 弱命中 |
| `0` | 无明显关系 |
| `-1` | 轻微反向 |
| `-2` | 明显反向 |

## Dimension Weight Rules

- 每个选项最多强命中 2 个维度。
- 每道题至少影响 1 个核心维度，最多影响 3 个。
- 同一道题的 4 个选项应覆盖不同方向，避免全部加同一维度。
- 维度权重优先服务用户画像，不能只为某个人物硬凑。

## Person Weight Rules

- 每个选项最多给 2 个常规人物加正分。
- 强人物命中必须来自 `thinkingMoves`、`decisionHeuristics` 或 `differentiationPoints`。
- 反向人物权重谨慎使用，只在该选项明显背离某人物核心动作时使用。
- `personWeights` 可以比 `dimensionWeights` 稀疏；不要每个选项都给所有人物打分。

## Explanation Keys

`explanationKeys` 用于报告系统解释匹配依据，建议格式：

```text
move.definition-check
move.reduce-intervention
move.ideal-model
move.structure-backside
move.value-genealogy
move.principle-cost
move.flexible-detour
```

每个选项至少 1 个 explanation key，最多 3 个。

## Coverage Rules

5 人 POC 阶段：

- 每个人物至少有 4 个强命中选项。
- 每个维度至少被 3 道题覆盖。
- 任意两个人物至少有 1 道直接区分题。

正式 12+6 阶段：

- 每个常规人物至少有 6 个强命中选项。
- 每个隐藏人物至少有 2 条独立触发路径。
- 每个维度至少被 4 道题覆盖。

## Confidence Rules

建议 scoring-system 后续输出：

- `top1Score`
- `top2Score`
- `margin`
- `dimensionShape`
- `lowConfidenceReason`

如果 `margin` 很小，进入 tie-breaker。题目设计系统需要为相邻人物准备 tie-breaker 题。
