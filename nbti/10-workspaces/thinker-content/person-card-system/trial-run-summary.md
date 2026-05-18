# Person Card System Trial Run Summary

更新时间：2026-05-18

## Scope

本轮试运行使用两个研究档案：

- `socrates`：历史审判场景 + 柏拉图对话文本案例。
- `laozi`：《道德经》文本隐喻 + 传统传记高风险材料。

目标是验证：

- `PersonResearchDossier -> PersonCardDraft` 的映射是否顺畅。
- `card-copy-scaffold` 是否能稳定生成有趣、可分享、可审核的文案。
- `caseSeeds.caseType` 与 `historicityRisk` 是否能正确影响文案选择。

## Outputs

| 人物 | 草稿 | JSON | Rubric | 主案例类型 | 结论 |
|---|---|---|---:|---|---|
| 苏格拉底 | `drafts/socrates/person-card-draft.md` | `drafts/socrates/person-card-draft.json` | 22/25 | verified-history | PASS AS DRAFT |
| 老子 | `drafts/laozi/person-card-draft.md` | `drafts/laozi/person-card-draft.json` | 23/25 | metaphor | PASS AS DRAFT |

## Findings

- 人物卡系统能稳定消费 `cardSeeds`、`thinkingMoves`、`caseSeeds`、`riskNotes`。
- 苏格拉底适合使用 `verified-history` 或 `textual-example` 做主场景，但审判材料仍需 QA/Safety 复核措辞。
- 老子更适合使用 `metaphor` 或 `textual-example`，不适合把高风险传统传记作为主场景。
- 文案脚手架有效：结果名、tagline、hitText、funnyRisks、signatureScene、shareLine 都能被结构化生成。
- `caseType` 和 `historicityRisk` 是必要字段，能帮助避免把文本隐喻或传统传记误写成确定历史事实。

## Open Improvements

- 为 `QuizSeed` 或人物卡草稿补充 `stemDraft`，让题目设计系统更容易复用案例。
- 为 `RiskNote` 增加 `publicMisread` 类别，用于记录大众常见误读，例如“无为=躺平”。
- 增加“分享版 / 报告版”双文案模式：
  - 分享版更短、更有梗。
  - 报告版更稳、更解释性。
- 后续批量生成时，应避免 18 张卡都使用同一类句式。

## Recommendation

人物卡系统可以阶段性收口，下一步优先进入 `quiz-design`。原因：题目设计会验证哪些人物标签真的可区分，哪些案例适合做题干，并可能反向要求人物卡调整标签或案例优先级。
