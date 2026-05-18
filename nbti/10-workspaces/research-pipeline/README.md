# Research Pipeline Workspace

更新时间：2026-05-18

## Agent

Research Pipeline Agent

## Mission

为 NBti 系列内容建立自动调研、材料收集、来源标注、结构化归纳的上游流水线。首版服务思想家系列，产出可被人物卡生成、题目设计、报告系统和 QA/Safety 复用的人物研究档案。

该工作区借鉴 `alchaincyf/nuwa-skill` 的“多源采集 -> 交叉验证 -> 框架提炼 -> 质量验证”思路，但不生成可运行人物 Skill，不模拟人物对话，也不直接输出用户可见内容。

## Inputs

- NBti 核心构思与项目边界。
- 思想家候选名单或待评估人物。
- 用户提供的一手材料、公开著作、访谈、演讲、论文、传记、权威二手研究。
- 无版权纠纷与公共讨论充分原则。
- 下游工作区需求：
  - `thinker-content` 需要人物卡、场景卡、案例素材和思维标签依据。
  - `quiz-design` 需要可区分的思维分歧、判断模式、案例题干和题目场景。
  - `qa-safety` 需要风险、争议、引用和不确定性记录。

## Exploration Outputs

- 人物材料覆盖度评估。
- 研究来源清单与可信度标注。
- 核心概念、思维动作、判断启发式候选。
- 与同系列其他人物的差异点。
- 名人真实故事、公共事件、文本案例、文本隐喻和可改写为题干的情境种子。
- 争议、误读、敏感表达和版权/肖像风险。
- 信息缺口与补充调研建议。

## Landing Outputs

- `PersonResearchDossier` 草稿。
- 每个人物的来源索引。
- 每个人物的可转译素材清单：
  - 人物卡素材。
  - 场景卡素材。
  - 案例素材。
  - 题目设计素材。
  - 风险与免责声明素材。
- 调研质量检查记录。

## Boundaries

- 不直接决定 12+6 最终名单。
- 不直接写用户可见人物卡终稿。
- 不直接设计题目权重或评分规则。
- 不把公开材料推断为人物真实内心。
- 不生成人物模拟对话 Skill。
- 不复制大段受版权保护文本，只记录短摘、摘要、来源和可验证事实。

## Pipeline

1. `Scope`：确认人物、系列、用途、下游消费场景和材料模式。
2. `Collect`：按多源维度收集材料，并记录来源、可信度、一手/二手属性。
3. `Extract`：抽取核心概念、思维动作、判断模式、典型场景、案例种子、反模式。
4. `Validate`：用可追溯、可区分、可转译、低风险四项标准筛选。
5. `Dossier`：生成结构化人物研究档案。
6. `Handoff`：向 `thinker-content`、`quiz-design`、`qa-safety` 交接可消费字段。

## Scenario Policy

- `Typical Scenarios` 记录可泛化的思维场景，例如“当共识未经解释时如何判断”。
- `Case Seeds` 记录可追溯的真实故事、传统传记、历史事件、公开决策、文本案例、文本隐喻或访谈片段。
- `caseType` 用于区分 `verified-history`、`traditional-biography`、`textual-example`、`metaphor`、`public-decision`、`later-legend`。
- `historicityRisk` 用于标记历史性风险：可验证历史事件通常较低，传统传记和后世传说通常较高，文本隐喻需要避免被写成真实经历。
- 题目设计应优先从 `Case Seeds` 中选取有吸引力的场景，再抽象成用户可代入的选择题。
- 案例必须保留来源、人物当时面临的约束、关键选择、后果和可改写边界。
- 不确定或争议较大的案例可以保留为 `DRAFT`，但不得作为用户可见题干的事实基础。

## Storage Convention

首版研究档案建议放在：

- `40-references/thinkers/<person-id>/research-dossier.md`
- `40-references/thinkers/<person-id>/research-dossier.json`
- `40-references/thinkers/<person-id>/sources.md`
- `40-references/thinkers/<person-id>/quality-check.md`

`person-id` 使用小写英文和连字符，例如 `socrates`、`laozi`、`hannah-arendt`。

## Downstream Contract

本工作区必须遵守：

- `20-contracts/person-research-dossier.schema.md`

字段含义需要变更时，先由总控 agent 更新契约和决策记录，再通知下游工作区。
