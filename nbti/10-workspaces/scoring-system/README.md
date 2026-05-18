# Scoring System Workspace

## Agent

Scoring Agent

## Mission

把题目答案转化为稳定、可解释、可回放的思想家匹配结果和隐藏触发结果。

## Inputs

- 题库。
- 维度定义。
- 选项权重。
- 隐藏触发草案。

## Exploration Outputs

- 匹配规则备选。
- 隐藏规则实验。
- 触发率估计。

## Landing Outputs

- 评分函数契约。
- `ScoreResult` 输出定义。
- 回放样例。
- 单元测试计划。

## Boundaries

- 不改变题目含义。
- 不随机触发隐藏思想家。
- 不让结果依赖不可回放的实时生成。

## Current Implementation

状态：POC implementation

代码入口：

- `src/scoring.js`：评分引擎，导出 `scoreAnswers(seriesPack, answers, options)`。
- `fixtures/thinkers-poc.js`：5 人 POC 题库、人物画像和 replay persona。
- `test/scoring.test.js`：评分引擎单元测试。
- `test/poc-replay.test.js`：POC 回放测试。
- `scoring-system-design-v0.md`：评分设计说明。

运行测试：

```powershell
node --test
```

如果使用 npm，在 Windows PowerShell 执行策略拦截 `npm.ps1` 时可使用：

```powershell
npm.cmd test
```

## Implemented Behavior

- 维度原始分与 `0..100` 归一化分。
- 直接人物权重分。
- 人物维度相似度。
- 默认 `directWeight 0.6 + dimensionWeight 0.4` 的常规匹配。
- `top1Score`、`top2Score`、`margin`、低置信与 tie-breaker 标记。
- 隐藏规则评估与可解释覆盖。
- `selectedAnswerTrace`、`explanationKeys` 和 diagnostics。
- 5 条稳定 replay path 与 2 条 mixed replay path。

## Current Limits

- POC fixture 中的选项权重是 scoring-system 为回放先落的机器可读版本，后续应与 `quiz-design` 的正式权重表对齐。
- 隐藏人物当前只在单元测试中验证机制，`thinkers-poc` fixture 暂不启用真实隐藏结果。
- 低置信阈值仍是 POC 配置，正式 12+6 人物池确定后需要重新校准。
