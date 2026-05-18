# Handoff After Scoring POC

更新时间：2026-05-18  
From：`scoring-system` / Scoring Agent  
To：`report-system`、`backend-data`、`frontend`、`quiz-design`、`qa-safety`

## Summary

评分系统 POC 已完成。当前实现可将思想家系列 5 人 demo 的答题结果转换为稳定、可解释、可回放的 `ScoreResult`，并支持低置信标记、tie-breaker 标记、隐藏规则评估机制和回放测试。

## Files

- `src/scoring.js`：评分引擎，导出 `scoreAnswers(seriesPack, answers, options)`。
- `fixtures/thinkers-poc.js`：5 人 POC 内容包、机器可读权重和 replay persona。
- `test/scoring.test.js`：评分引擎行为测试。
- `test/poc-replay.test.js`：5 条稳定 replay path + 2 条 mixed path。
- `scoring-system-design-v0.md`：评分系统设计方案。
- `README.md`：当前实现说明、运行方式和边界。

## Decisions Made

- 常规评分采用 `directPersonScore * 0.6 + dimensionSimilarity * 0.4`。
- 维度分输出原始分与 `0..100` 归一化分。
- 维度相似度采用平均绝对差方案，不使用欧氏距离或余弦相似。
- 低置信通过 `margin` 判断，输出 `confidenceLevel`、`lowConfidenceReason` 和 `tieBreakerGroupId`。
- 隐藏思想家作为规则覆盖层，在常规评分后决策，不允许随机触发。
- `ScoreResult` 保留 `selectedAnswerTrace`、`explanationKeys` 和 diagnostics，方便报告解释与 QA 回放。

## Verification

已通过：

```powershell
node --test
npm.cmd test
```

当前测试结果：`12 pass / 0 fail`。

## Open Questions

- `quiz-design` 仍需把正式选项权重补成权威机器可读版本；当前 fixture 是 scoring-system 为 POC 回放先落的实现版本。
- 正式 12+6 人物池确定后，需要重新校准维度、人物权重比例和 margin 阈值。
- 低置信结果在用户侧是展示“双结果”，还是追加 tie-breaker，需要 `product-ux` 与 `report-system` 决策。
- 隐藏人物名单未定，当前只验证隐藏触发机制，没有启用正式隐藏结果。

## Risks

- POC fixture 中存在少量为满足 replay top3 排序而加入的弱人物权重，后续必须由 `quiz-design` 审核。
- 当前隐藏阈值支持小容差，用于抵消归一化取整边界；正式规则上线前需要 QA 确认。
- `diagnostics` 信息较完整，前端生产环境是否暴露需由 `backend-data` 或总控决定。

## Required Next Action

- `report-system` 可基于 `ScoreResult.explanationKeys`、`primaryPersonId`、`secondaryPersonIds` 和 `dimensionShape` 设计报告模板。
- `backend-data` 可基于 `scoreAnswers` 输入输出定义 API 与存储字段。
- `frontend` 可先用 `fixtures/thinkers-poc.js` 驱动测试页到结果页闭环。
- `quiz-design` 需要补正式机器可读权重，并确认 POC fixture 是否可作为初版权重草案。
- `qa-safety` 需要检查低置信、隐藏触发和人物解释是否避免心理诊断式断言。
