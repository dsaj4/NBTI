# Socrates Research Quality Check

更新时间：2026-05-18

## Result

状态：PASS AS DRAFT

本次试运行能产出可供下游消费的人物研究档案，但流程仍偏人工整理。适合进入下一步人物卡和题目 seed 验证，不适合直接进入用户可见内容。

## Checks

| 检查项 | 结果 | 备注 |
|---|---|---|
| 至少 5 个可靠来源 | PASS | 本轮使用 9 个来源，其中 7 个作为主要依据。 |
| 至少 2 个一手或权威二手来源 | PASS | 柏拉图、色诺芬文本 + SEP/IEP。 |
| 区分材料事实和研究推断 | PARTIAL | Markdown 中已提示限制，但 JSON 级字段仍需更严格区分。 |
| 支持人物卡草稿 | PASS | 已形成结果名、标签、一句话模型和可借鉴动作。 |
| 支持题目设计分歧点 | PASS | 已形成 3 个 quiz seeds 和 5 个差异点。 |
| 支持案例题干 | PASS | 已补充审判自辩、拒绝越狱、追问虔敬、追问勇敢等 case seeds。 |
| 包含风险与免责声明素材 | PASS | 已记录 source-gap、overclaim、diagnosis 等风险。 |

## Operational Notes

- `research-dossier.template.md` 能支撑首轮试跑，但表格字段较多，人工填写时容易在 `Core Concepts`、`Thinking Moves`、`Decision Heuristics` 中重复。
- 来源 ID 很有用，应强制保留。没有来源 ID，后续 QA 很难回溯。
- `Differentiation Points` 是连接人物研究和题目设计的关键字段，本轮证明它比单纯“人物标签”更有价值。
- `Case Seeds` 应成为题目设计的优先入口：先让用户进入可追溯情境，再把思维分歧藏进选项。
- `Risk Notes` 需要前置，而不是最后补。苏格拉底这种历史人物风险低，但 source-gap 很高，容易被忽略。

## Suggested Improvements

1. 将 `ResearchClaim` 统一为一张“可验证主张表”，再由视图派生出 core concepts、thinking moves、decision heuristics，减少重复。
2. 增加 `claimType` 字段：concept / move / heuristic / scenario / risk，便于 JSON 结构和 Markdown 表格同步。
3. 给 `Differentiation Points` 增加 `quizDimensionHint` 字段，例如 definition-first、system-building、empirical-classification、structural-critique。
4. 给 `Case Seeds` 增加“题干改写草稿”和“可保留事实/必须抽象处理”字段，降低 quiz-design 二次加工成本。
5. 增加“下游最小验收”：每个研究档案至少交付 1 个 card seed、2 个 quiz seed、2 个 case seeds、3 个 risk notes。
6. 下一次试跑应选择一个风格完全不同的人物，例如老子或马克思，用来检查模板是否过度偏向西方哲学对话型人物。
