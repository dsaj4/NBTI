# Quiz Design Handoff Note

更新时间：2026-05-18  
状态：DRAFT

## From

工作区 / Agent：`quiz-design` / Quiz Design Agent

## To

建议下一站：

- `scoring-system`：实现维度计分、人物匹配、回放测试。
- `qa-safety`：审核 POC 题目风险和题目写作脚手架规则。
- `orchestrator`：决定是否将当前 POC 纳入 `thinkers-v0` 系列内容包草案。

## Summary

题目设计系统已完成第一阶段搭建，并基于 5 人 demo set 完成试运行：

- 苏格拉底：概念验票员。
- 老子：低耗系统管理员。
- 柏拉图：洞外建模师。
- 马克思：墙后施工图读者。
- 尼采：人生规则卸载器。

当前系统已经能把上游 `research-dossier` 与 `person-card-draft` 转为：

- 维度候选。
- 题目设计契约。
- POC 题库。
- 权重规则。
- 写作脚手架。
- 隐藏触发机制草案。
- 样例答案矩阵。
- 给 scoring-system 的交接说明。

## Files

- `README.md`
- `demo-person-set.md`
- `quiz-design-system.md`
- `quiz-contract.schema.md`
- `dimension-candidates.md`
- `question-style-guide.md`
- `question-writing-scaffold/`
- `machine-readable/thinkers-poc-weighted-pack.json`
- `option-weighting-rules.md`
- `question-bank-poc.md`
- `hidden-trigger-rules-draft.md`
- `replay-matrix-draft.md`
- `handoff-to-scoring.md`
- `qa-notes.md`

## Decisions Made

- 首版问题设计不复用 SBTI 的四轴模型，只借鉴其短场景、具体物件、轻微夸张和选项权重稳定的题感。
- 题目测“思维动作”，不测哲学知识，也不直接问用户像哪个思想家。
- POC 使用 6 个候选维度，后续 12+6 人物补齐后需要重新聚类。
- 当前题目采用固定问卷 POC，不启用完整动态分支。
- 隐藏人物触发机制先保留草案，等隐藏人物名单确定后再正式设计。
- 写作脚手架只能改表达，不能改维度、权重、人物分叉和来源锚点。

## Open Questions

- 12+6 正式人物池尚未确定。
- 6 个候选维度是否能覆盖完整思想家池，仍需后续验证。
- `Q3_OVERPACKED_PLAN` 的 C 选项使用 future `aristotle` 占位，正式题库需替换或补齐亚里士多德材料。
- POC 题库已补成机器可读 JSON，但仍为 DRAFT，需要 scoring-system 与 QA/Safety 对齐审核。
- 每个选项已补齐 POC 级 `dimensionWeights`、`personWeights`、`explanationKeys`、`sourceClaimIds`；后续 12+6 正式池仍需重校准。
- scoring-system 尚未验证 replay matrix 是否稳定命中预期人物。
- 隐藏触发率目标尚未用数据校准。

## Risks

- 当前 POC 只有 5 人，维度可能偏向这 5 人，扩展到 18 人时需要重构。
- 部分题目涉及尼采、马克思和原则代价，需要 QA/Safety 防止误读为现实政治立场、强者崇拜或道德规训。
- POC 题目已有趣味改写，但还未做用户测试，仍可能存在选项吸引力不均衡。
- 未进入 READY 状态，不能作为用户可见正式题库发布。

## Required Next Action

建议下一步进入 `scoring-system`：

1. 用 `machine-readable/thinkers-poc-weighted-pack.json` 替换或生成 scoring-system 的 POC fixture。
2. 确认 scoring-system 当前回放结果是否仍稳定。
3. 对比 scoring-system 原 `fixtures/thinkers-poc.js`，标记所有权重差异。
4. 跑 `replay-matrix-draft.md` 中的 5 条典型路径和 2 条混合路径。
5. 反向标记哪些题目需要调整权重或改写选项。

并行建议：

- `qa-safety` 审核 `question-bank-poc.md`、`question-writing-scaffold/risk-rules.md`、`qa-notes.md`。
- `orchestrator` 决定是否把 `quiz-contract.schema.md` 提升到 `20-contracts` 共享契约草案。
