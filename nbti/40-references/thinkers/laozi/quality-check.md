# Laozi Research Quality Check

更新时间：2026-05-18

## Result

状态：PASS AS DRAFT

第二次试运行证明 `research-pipeline` 不只适合苏格拉底式对话人物，也能处理“文本强、传记弱”的思想家。`Case Seeds` 已增加 `caseType` 与 `historicityRisk`：老子这类人物不能强求都有可验证传记故事，必须允许“文本案例/文本隐喻”作为题目场景来源。

## Checks

| 检查项 | 结果 | 备注 |
|---|---|---|
| 至少 5 个可靠来源 | PASS | 本轮使用 8 个来源。 |
| 至少 2 个一手或权威二手来源 | PASS | 《道德经》《史记》+ SEP/IEP/Britannica/IU。 |
| 区分材料事实和研究推断 | PARTIAL | Markdown 中已标注传记不确定；JSON 中仍需更明确区分 real-case 与 text-case。 |
| 支持人物卡草稿 | PASS | 已形成“反向松弛大师”及标签体系。 |
| 支持题目设计分歧点 | PASS | 已形成 4 个 quiz seeds 和 5 个差异点。 |
| 支持案例题干 | PASS | 有《史记》传统传记与《道德经》文本案例，已用 `caseType` 和 `historicityRisk` 区分。 |
| 包含风险与免责声明素材 | PASS | 已记录 source-gap、overclaim、religious、controversy、copyright。 |

## Operational Notes

- `Case Seeds` 对老子更合适，因为最强的题干素材不是“真实生平故事”，而是《道德经》里的文本案例和隐喻案例。
- 本轮已将 `RealCaseSeed` 改成更泛化的 `CaseSeed`，并新增 `caseType` 与 `historicityRisk`。
- 老子的传记故事有吸引力，但风险比文本案例高。题目设计应优先用“水”“空处”“难事作于易”等文本案例。
- 对非西方思想家，`domainTags` 和 `differentiationPoints` 需要支持中文概念原词，不能只依赖英文哲学标签。

## Suggested Improvements

1. 给 `QuizSeed` 增加 `stemDraft` 字段，让研究流水线直接提供“题干草案”，降低 quiz-design 加工成本。
2. 给 `RiskNote` 增加 `publicMisread` 类别，专门记录大众容易误读的概念，例如“无为=躺平”。
3. 下一轮可选择马克思或达尔文，检验真实历史案例丰富型人物是否需要更强的事件时间线字段。
