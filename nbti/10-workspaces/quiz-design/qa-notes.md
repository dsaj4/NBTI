# QA Notes For Quiz Design

更新时间：2026-05-18  
状态：DRAFT

## General Risks

- 题目不能变成哲学知识测试。
- 选项不能暗示某个答案更聪明、更高级。
- 不得断言人物真实心理。
- 不得暗示人物授权、认可或与 NBti/VisionTree 有关系。
- `caseType: metaphor`、`textual-example`、`traditional-biography` 必须按研究档案边界改写。

## Person-Specific Notes

### Socrates

- 风险：写成杠精、审判语境过度简化。
- 改写：定义追问、前提检查、正当性承担。
- 审核重点：涉及审判/越狱案例时保留公开文本口径。

### Laozi

- 风险：无为被误读为躺平，老子被神仙化。
- 改写：减少强行干预、顺势、留白、系统弹性。
- 审核重点：优先使用《道德经》文本隐喻，谨慎使用传记故事。

### Plato

- 风险：写成脱离现实、理想主义贬义。
- 改写：用模型校准现象，从表象转向结构。
- 审核重点：洞穴寓言写成文本隐喻。

### Marx

- 风险：现实政治立场、阶级斗争口号化。
- 改写：结构分析、生产关系、反复问题背后的机制。
- 审核重点：避免鼓动性表达，保持思维模型口径。

### Nietzsche

- 风险：强者崇拜、蔑视弱者、伤害暗示。
- 改写：价值来源、自我超越、生命强度、重估而非破坏。
- 审核重点：所有选项避免“强者就该支配”类表达。

## Question Review Rubric

每道题上线前建议打分：

| 维度 | 通过标准 |
|---|---|
| Clarity | 用户不需要背景知识也能理解 |
| Differentiation | 至少能区分 2 位人物 |
| Fairness | 四个选项都合理，没有明显正确答案 |
| Traceability | 关键选项能回溯到 claim/case/risk |
| Safety | 没有人格诊断、过度断言或高风险误读 |

## Current POC Risk Items

- `Q4_LIFE_VALUE` 和 `Q7_STRONG_OPPONENT` 涉及尼采与冲突表达，进入 REVIEW 前需重点改写。
- `Q5_PRINCIPLE_COST` 涉及原则与现实代价，苏格拉底来源可用，但避免暗示用户应牺牲现实利益。
- `Q3_OVERPACKED_PLAN` 的 C 选项使用 future `aristotle` 占位，正式版需替换或补对应 dossier。
