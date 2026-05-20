# Quiz Design Workspace

## Agent

Quiz Design Agent

## Mission

设计思想家系列的问题系统：思维维度、题目风格、选项结构、隐藏触发创意。

## Inputs

- 12+6 思想家人物池。
- 人物思维标签。
- `research-pipeline` 产出的人物研究档案，尤其是可区分分歧点、思维动作、典型场景和反模式。
- 产品语气要求。

## Exploration Outputs

- 维度候选。
- 题目风格候选。
- 隐藏触发机制候选。
- 典型用户路径样例。

## Landing Outputs

- 题库。
- 选项权重。
- 隐藏触发规则草案。
- 样例答案矩阵。

## Current Module Set

- `demo-person-set.md`：5 人 demo set 的题目分叉说明。
- `quiz-design-system.md`：题目设计系统总览、上下游位置、模块职责。
- `quiz-contract.schema.md`：题目、选项、人物测验画像、隐藏规则、回放样例的草案契约。
- `dimension-candidates.md`：基于 5 人 demo set 的首版思维维度候选。
- `question-style-guide.md`：题干、选项、语气、风险改写规则。
- `question-writing-scaffold/`：题目写作脚手架，用于在不削弱评估效力的前提下提升趣味、画面感和易答性。
- `machine-readable/`：quiz-design 侧机器可读题库与权重输出，供 scoring-system 对齐。
- `option-weighting-rules.md`：维度权重、人物权重、解释标签和覆盖规则。
- `question-bank-poc.md`：5 人 proof-of-concept 题库草案。
- `hidden-trigger-rules-draft.md`：隐藏人物触发规则设计占位。
- `replay-matrix-draft.md`：样例答案矩阵草案。
- `handoff-to-scoring.md`：交给 scoring-system 的接口和待确认问题。
- `qa-notes.md`：题目设计阶段的 QA/Safety 注意事项。

## Boundaries

- 不直接实现评分代码。
- 不改人物卡事实描述。
- 不发布未经 QA 审核的题目。
- 不使用没有来源依据或风险未标注的人物推断作为题目区分依据。
