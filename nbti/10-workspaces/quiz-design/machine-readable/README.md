# Quiz Design Machine-Readable Outputs

更新时间：2026-05-18  
状态：DRAFT

## Files

- `thinkers-poc-weighted-pack.json`：quiz-design 侧权威的 5 人 POC 机器可读题库与权重草案。

## Relationship To Scoring Fixture

`scoring-system/fixtures/thinkers-poc.js` 是评分系统为了验证算法先落地的 POC fixture。  
`thinkers-poc-weighted-pack.json` 是 quiz-design 对同一 POC 的正式机器可读权重来源。

差异：

- JSON 包含正式题干和选项文案。
- JSON 保留 `purpose`、`targetDimensions`、`differentiatesPersonIds`、`riskLevel`。
- JSON 用真实 `sourceClaimIds` 替代 `poc.synthetic-weight`。
- JSON 保留 replay personas，便于 scoring-system 对齐测试。

## Status

当前仍为 `DRAFT`：

- 可供 scoring-system 替换 POC fixture 或生成 fixture。
- 可供 qa-safety 审核来源锚点与风险。
- 不可作为 READY 用户可见题库发布。

## Validation

已用 `scoring-system/src/scoring.js` 直接读取 `thinkers-poc-weighted-pack.json` 做 POC 回放验证：

- 5 条 stable replay path 均命中预期主人物。
- 2 条 boundary replay path 均进入 `low` confidence，并输出预期 tie-breaker group：
  - `socrates__plato`
  - `marx__nietzsche`
- JSON 中不再包含 `poc.synthetic-weight`。

## Known Issues

- `Q3_OVERPACKED_PLAN` 的 C 选项仍是 future Aristotle 占位，目前用 `plato`/`marx` 弱权重支撑 POC 回放。
- 隐藏人物为空，隐藏触发规则未启用。
- 12+6 正式人物池确定后，维度和权重需要重新校准。
