# Person Card System

更新时间：2026-05-18

## Purpose

人物卡系统是 `thinker-content` 的核心落地模块，负责把 `research-pipeline` 产出的 `PersonResearchDossier` 转化为可审核、可分享、可进入系列内容包的 `PersonCardDraft`。

它不重新调研人物，也不直接生成最终上线内容；它做的是：把研究档案中的思维模型、案例、风险和来源，稳定转译成用户一眼能懂的人物结果卡草稿。

## Position In Pipeline

```text
PersonResearchDossier
  -> Person Card System
  -> PersonCardDraft
  -> QA/Safety Review
  -> Series Pack
  -> Report System / Frontend
```

## Responsibilities

- 从 `cardSeeds` 提炼人物结果名、标签和一句话模型。
- 从 `coreConcepts`、`thinkingMoves`、`decisionHeuristics` 提炼思维动作。
- 从 `caseSeeds` 选择 1-2 个代表案例，改写成可读、可分享、可回溯的卡片场景。
- 从 `riskNotes`、`sourceSummary`、`researchScope.knownLimitations` 提炼安全表达口径。
- 使用 `card-copy-scaffold` 生成稳定、有趣、可复用的文案草稿。
- 保留 `sourceClaimIds`、`caseSeedIds`、`riskNoteIds`，方便 QA/Safety 回溯。

## Boundaries

- 不绕过 `PersonResearchDossier` 直接写人物事实。
- 不新增未经来源支持的人物故事、名言、心理动机。
- 不决定题目权重、隐藏触发规则或评分逻辑。
- 不把 `caseType: metaphor`、`traditional-biography`、`later-legend` 写成确定历史事实。
- 不断言“人物真实内心/真实性格”。
- 不暗示人物授权、认可或与 NBti/VisionTree 有关系。
- 不使用未经授权的现代肖像、译文或版权素材。

## Inputs

- `PersonResearchDossier`
- NBti 项目边界与免责声明
- `card-copy-scaffold` 的语气、模板、示例和风险规则

## Outputs

- `PersonCardDraft`
- 人物卡风险备注
- 引用和来源回溯字段
- 给 `report-system`、`qa-safety`、`series-pack` 的交接说明

## Generation Flow

1. `Intake`：读取研究档案，确认 `qualityGate.supportsPersonCard` 为 true。
2. `Material Selection`：选择 card seed、3-5 个核心标签、2-4 个思维动作、1 个主案例。
3. `Copy Drafting`：调用文案脚手架生成标题、tagline、主描述、轻吐槽、场景小剧场、分享句。
4. `Traceability Check`：每个关键句必须能回到 claim/case/risk/source。
5. `Risk Rewrite`：根据 risk rules 改写过度断言、诊断化表达、历史性风险表达。
6. `Rubric Review`：用文案评分表检查命中感、记忆点、准确性、趣味性和安全性。
7. `Handoff`：输出 DRAFT，交给 QA/Safety 与 Report System。

## Minimum Acceptance

一张 `PersonCardDraft` 至少需要：

- 1 个结果名。
- 1 条可分享 tagline。
- 3-5 个思维标签。
- 1 段命中用户的主描述。
- 2-4 个思维动作。
- 1 个代表案例或场景。
- 1 条可借鉴动作。
- 1 条安全口径。
- 可回溯的 `sourceClaimIds`、`caseSeedIds`、`riskNoteIds`。
