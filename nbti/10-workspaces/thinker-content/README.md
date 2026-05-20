# Thinker Content Workspace

## Agent

Content Research Agent

## Mission

为思想家系列产出 12+6 人物候选、思维标签、人物卡、思维场景卡和内容风险备注。

## Inputs

- VisionTree 核心理念。
- NBti 核心构思。
- `research-pipeline` 产出的人物研究档案。
- 无版权纠纷与公共讨论充分原则。

## Exploration Outputs

- 12 个常见思想家候选。
- 6 个稀有/隐藏思想家候选。
- 每个人物的思维模型标签。
- 每个人物的典型思维场景。

## Landing Outputs

- 人物卡草稿。
- 场景卡草稿。
- 可测思维画像 `ThinkingProfile`。
- 免责声明建议。
- 引用与风险记录。

## Internal Systems

- `person-card-system/`：把 `PersonResearchDossier` 转化为 `PersonCardDraft` 的结构化人物卡系统。
- `thinking-profiles/`：把人物内容升级为可测思维画像，供题目、评分、报告和视觉共用。
- `card-copy-scaffold/`：指导 LLM 进行稳定、有趣、可复用、可审核文案创作的脚手架。

## Boundaries

- 不做心理诊断。
- 不断言人物真实内心。
- 不使用未经授权的当代人物肖像或版权素材。
- 不决定题目权重。
- 不绕过研究档案直接把未验证材料写入用户可见内容。
