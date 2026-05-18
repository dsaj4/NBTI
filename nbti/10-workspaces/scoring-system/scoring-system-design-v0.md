# Scoring System Design v0

更新时间：2026-05-18  
状态：DRAFT  
负责人：Scoring Agent  
范围：思想家系列 5 人 POC，预留 12+6 扩展

## 1. 工作职责

`scoring-system` 负责把用户答题数据转换成稳定、可解释、可回放的思想家匹配结果。

本系统负责：

- 计算用户在各思维维度上的原始分与归一化分。
- 计算常规人物匹配分，输出主结果和备选结果。
- 判断低置信结果，并标记是否需要 tie-breaker。
- 判断隐藏思想家触发规则，输出触发依据。
- 汇总解释线索 `explanationKeys`，供 `report-system` 生成报告。
- 提供回放样例和单元测试计划，保证同一答案在同一系列版本下结果一致。

本系统不负责：

- 修改题目、选项或人物含义。
- 随机触发隐藏结果。
- 实时生成报告文本。
- 判定用户真实人格或心理状态。

## 2. 输入材料

POC 阶段输入来自 `quiz-design`：

- `dimension-candidates.md`：维度定义与 5 人初始画像。
- `question-bank-poc.md`：8 道 POC 题。
- `option-weighting-rules.md`：选项权重规则。
- `hidden-trigger-rules-draft.md`：隐藏触发机制草案。
- `replay-matrix-draft.md`：典型路径与边界路径。
- `quiz-contract.schema.md`：题目、选项、隐藏规则、回放人格的数据形状。

当前 POC 人物：

- `socrates`
- `laozi`
- `plato`
- `marx`
- `nietzsche`

当前 POC 维度：

- `D1_CONCEPT_VS_SITUATION`
- `D2_STRUCTURE_VS_MODEL`
- `D3_VALUE_REVALUATION`
- `D4_INTERVENTION_VS_MINIMAL_ACTION`
- `D5_PRINCIPLE_VS_DETOUR`
- `D6_SELF_CREATION_VS_COMMON_STRUCTURE`

## 3. 总体评分管线

建议首版评分分为 7 步：

1. 校验输入：确认 `seriesId`、`seriesVersion`、题目 ID、选项 ID 都存在于同一内容包版本。
2. 聚合维度权重：累加所有已选选项的 `dimensionWeights`，得到 `dimensionScoresRaw`。
3. 归一化维度分：按每个维度在当前题库中的最大可能绝对值，把原始分映射到 `0..100`。
4. 聚合人物直接权重：累加已选选项的 `personWeights`，得到 `directPersonScores`。
5. 计算维度相似度：将用户归一化维度形状与 `PersonQuizProfile.coreDimensions` 做相似度比较。
6. 合成常规人物分：用直接人物权重与维度相似度加权，排序得到 top results。
7. 并行检查隐藏触发和低置信：隐藏规则命中时覆盖主结果；低置信时输出 tie-breaker 建议。

推荐 POC 初始合成比例：

```text
finalRegularScore = directPersonScoreNormalized * 0.6 + dimensionSimilarity * 0.4
```

理由：

- POC 题目已经明确给了人物强命中，直接人物分应主导早期命中稳定性。
- 维度相似度用于防止某一两个强选项把结果推歪，也为后续 12+6 扩展保留通用性。
- 这个比例容易通过 replay matrix 调参，先不引入复杂模型。

## 4. 维度分计算

### 4.1 原始分

每个答案选项包含：

```ts
dimensionWeights: Record<dimensionId, -2 | -1 | 0 | 1 | 2>
```

用户维度原始分：

```text
dimensionScoresRaw[D] = sum(selectedOption.dimensionWeights[D])
```

缺失维度按 `0` 处理。

### 4.2 归一化分

每个维度的题库覆盖量不同，不能直接比较原始分。建议对每个维度预计算：

```text
dimensionMaxAbs[D] = sum(max(abs(option.dimensionWeights[D])) for each question touching D)
```

归一化：

```text
dimensionScores[D] = round(((raw[D] + dimensionMaxAbs[D]) / (2 * dimensionMaxAbs[D])) * 100)
```

当某维度没有覆盖题目时，归一化为 `50`，并在 diagnostics 中标记 `dimensionNotCovered`。

解释：

- `0` 表示强低极。
- `50` 表示中性或未明显倾向。
- `100` 表示强高极。

## 5. 人物匹配分

### 5.1 直接人物分

每个答案选项包含：

```ts
personWeights: Record<personId, -2 | -1 | 0 | 1 | 2>
```

直接人物原始分：

```text
directPersonScoresRaw[P] = sum(selectedOption.personWeights[P])
```

归一化到 `0..100`：

```text
directPersonScoreNormalized[P] =
  clamp(round((raw[P] - minRawPossible[P]) / (maxRawPossible[P] - minRawPossible[P]) * 100), 0, 100)
```

如果早期题库没有为每个人物定义完整负向空间，可以先使用简化版：

```text
directPersonScoreNormalized[P] = clamp(round(raw[P] / maxPositivePossible[P] * 100), 0, 100)
```

POC 建议先用简化版，等选项补齐反向权重后再切换到完整归一化。

### 5.2 维度相似度

`PersonQuizProfile.coreDimensions` 当前是 `-2..+2`。先映射到 `0..100`：

```text
-2 -> 0
-1 -> 25
 0 -> 50
 1 -> 75
 2 -> 100
```

推荐 POC 使用平均绝对差相似度：

```text
dimensionSimilarity[P] =
  100 - average(abs(userDimensionScore[D] - profileDimensionScore[P][D]))
```

理由：

- 比欧氏距离更容易解释。
- 比余弦相似更适合带高低极含义的维度。
- 对报告系统也更直观：差异来自哪些维度一眼可见。

### 5.3 最终常规分

```text
regularScore[P] =
  directPersonScoreNormalized[P] * directWeight
  + dimensionSimilarity[P] * dimensionWeight
```

POC 默认：

```ts
directWeight = 0.6;
dimensionWeight = 0.4;
```

输出排序：

- `primaryPersonId`：常规分最高人物，除非隐藏规则覆盖。
- `secondaryPersonIds`：常规分第 2 到第 4 名，隐藏覆盖时也保留。
- `top1Score`
- `top2Score`
- `margin = top1Score - top2Score`

## 6. 低置信与 Tie-Breaker

低置信不是失败状态，而是“当前答案不足以稳定区分相邻人物”。

POC 建议阈值：

```ts
lowConfidenceMarginThreshold = 8;
strongTieMarginThreshold = 4;
```

规则：

- `margin >= 8`：常规输出。
- `4 <= margin < 8`：输出主结果，但标记 `lowConfidenceReason: "narrow-margin"`。
- `margin < 4`：建议进入 tie-breaker。

已知混淆组：

- `socrates` vs `plato`：定义追问 vs 理想建模。
- `marx` vs `nietzsche`：结构来源 vs 价值来源。

Tie-breaker 设计建议：

- 评分系统不自行发明追问题。
- 评分系统只输出 `tieBreakerGroupId` 和候选人物。
- 由 `quiz-design` 提供对应题目。
- 追加题回答后，重新评分；追加题可提高该混淆组内的 `personWeights` 占比。

## 7. 隐藏触发设计

隐藏触发应与常规评分并行计算，最终在常规评分之后决策是否覆盖。

推荐执行顺序：

1. 先完成常规评分，得到 `regularTopResults`、`margin` 和 `dimensionScores`。
2. 计算所有隐藏规则的 `ruleConfidence`。
3. 过滤未达到 `minConfidence` 的隐藏规则。
4. 如果有多个隐藏规则命中，选择 `ruleConfidence` 最高者；若接近，则标记 `hiddenConflict`，不强行覆盖。
5. 隐藏规则覆盖主结果时，保留常规 top results 作为 `secondaryPersonIds` 和 diagnostics。

### 7.1 规则类型

支持四类条件：

- `dimension-threshold`：维度高低极阈值。
- `option-combo`：特定选项组合。
- `contrast-pattern`：通常相反的倾向同时出现。
- `tie-breaker-answer`：边界状态下追加题确认。

### 7.2 覆盖条件

隐藏结果必须同时满足：

- 规则自身条件成立。
- `ruleConfidence >= minConfidence`。
- 没有高置信常规结果被硬覆盖。

建议：

```text
如果 regular margin >= 12 且 hidden ruleConfidence < 0.85，不覆盖常规结果。
如果 regular margin < 12 且 hidden ruleConfidence >= minConfidence，可覆盖。
```

理由：

- 隐藏类型应该抓稀有模式，不应吞掉稳定常规人格。
- 用户分享隐藏结果时仍要能解释“为什么不是常规第一名”。

### 7.3 触发率治理

上线前用 replay 和模拟样本估计触发率。首版目标：

```text
hiddenTriggerRate = 5% - 12%
```

治理指标：

- 每个隐藏人物至少 2 条独立 replay path。
- 每条隐藏规则必须输出 `triggeredRuleIds` 和解释文案 key。
- 隐藏结果不能依赖随机数、时间、设备或实时生成内容。

## 8. ScoreResult 契约建议

建议将架构草案中的 `ScoreResult` 扩展为可调试、可报告、可回放的结构：

```ts
type ScoreResult = {
  seriesId: string;
  seriesVersion: string;
  scoringVersion: string;

  primaryPersonId: string;
  secondaryPersonIds: string[];
  isHiddenResult: boolean;
  hiddenPersonId?: string;
  triggeredRuleIds: string[];

  dimensionScoresRaw: Record<string, number>;
  dimensionScores: Record<string, number>;
  dimensionShape: Record<string, "low" | "mid" | "high">;

  directPersonScores: Record<string, number>;
  dimensionSimilarityScores: Record<string, number>;
  regularScores: Record<string, number>;

  top1Score: number;
  top2Score: number;
  margin: number;
  confidenceLevel: "high" | "medium" | "low" | "tie-breaker-needed";
  lowConfidenceReason?: "narrow-margin" | "insufficient-coverage" | "hidden-conflict";
  tieBreakerGroupId?: string;

  explanationKeys: string[];
  selectedAnswerTrace: AnswerTrace[];

  diagnostics: ScoreDiagnostics;
};

type AnswerTrace = {
  questionId: string;
  optionId: string;
  dimensionWeights: Record<string, number>;
  personWeights: Record<string, number>;
  explanationKeys: string[];
};

type ScoreDiagnostics = {
  algorithm: "weighted-direct-plus-dimension-similarity";
  directWeight: number;
  dimensionWeight: number;
  hiddenRuleEvaluations: HiddenRuleEvaluation[];
  warnings: string[];
};

type HiddenRuleEvaluation = {
  ruleId: string;
  hiddenPersonId: string;
  matched: boolean;
  confidence: number;
  failedConditions: string[];
};
```

对外给前端和报告系统时，可以裁剪 diagnostics；但测试与回放必须保留完整结构。

## 9. Explanation Keys 汇总

`explanationKeys` 不应该简单返回所有选项 key，否则报告会散。

建议规则：

1. 统计所有已选选项的 key 频次。
2. 优先保留与 `primaryPersonId` 的强命中选项相关的 key。
3. 过滤重复或互相冲突的 key。
4. 输出前 3 到 5 个 key。

POC 示例：

```text
move.definition-check
move.principle-cost
move.structure-backside
move.reduce-intervention
move.value-genealogy
```

报告系统使用这些 key 选择“你为什么像这位思想家”的解释片段。

## 10. 回放测试计划

POC 必须先通过 `replay-matrix-draft.md` 中的 7 条路径：

常规命中：

- `RP-SOCRATES-01` -> `socrates`
- `RP-LAOZI-01` -> `laozi`
- `RP-PLATO-01` -> `plato`
- `RP-MARX-01` -> `marx`
- `RP-NIETZSCHE-01` -> `nietzsche`

边界路径：

- `RP-MIXED-SOCRATES-PLATO` -> `tie-breaker-needed` 或低置信。
- `RP-MIXED-MARX-NIETZSCHE` -> `tie-breaker-needed` 或低置信。

单元测试建议：

- 同一 `seriesVersion` + 同一答案，多次运行输出完全一致。
- 缺失题目答案时返回可解释错误，不静默猜测。
- 未知题目 ID 或选项 ID 直接失败。
- 维度未覆盖时输出 `dimensionNotCovered` warning。
- 隐藏触发不使用随机数。
- `explanationKeys` 至少 1 个，最多 5 个。
- 低置信 margin 阈值按配置生效。

## 11. 当前 POC 落地优先级

P0：

- 补齐每个 POC 选项的 `dimensionWeights`、`personWeights`、`explanationKeys`。
- 实现维度分、直接人物分、维度相似度、常规合成分。
- 跑通 5 条常规 replay path。

P1：

- 实现低置信与 tie-breaker 标记。
- 跑通 2 条 mixed replay path。
- 输出完整 `ScoreResult` diagnostics。

P2：

- 接入隐藏规则评估器，但先不启用真实隐藏人物覆盖。
- 用模拟规则验证隐藏触发流程、冲突处理和触发率统计。

## 12. 待确认问题

- `personWeights` 的反向分是否在 POC 阶段补齐；如果不补齐，直接人物分先用正向归一化。
- 低置信结果在用户侧是否直接展示“双结果”，还是必须追加 tie-breaker。
- 12+6 人物名单确定后，当前 6 个维度是否需要重聚类。
- 隐藏人物名单确定后，每个隐藏人物需要由 `quiz-design` 提供至少 2 条独立触发路径。
- `ScoreResult` 中 diagnostics 是否只在服务端保留，还是允许前端开发环境读取。

## 13. 结论

评分系统 v0 建议采用“直接人物权重 60% + 维度相似度 40%”的透明混合方案。它足够简单，能服务 5 人 POC 的稳定命中；同时通过 `dimensionScores`、`regularScores`、`triggeredRuleIds` 和 `selectedAnswerTrace` 保留解释与回放能力。隐藏思想家不进入随机池，而是作为规则覆盖层，在常规评分之后基于明确回答模式触发。

这版方案的关键验收不是“看起来像智能模型”，而是：同一答案可复现、边界结果可解释、隐藏触发可审计、报告系统拿到的不只是人物 ID。
