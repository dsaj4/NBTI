# Report Page Copy Spec

更新时间：2026-06-16  
状态：REFERENCE SPEC  
适用范围：报告页可见文案、LLM 创作约束、variant 文案、分享文案

> 当前主口径见 `../PROJECT-BRIEF.md`。本文用于文案和安全边界复核；概念设计阶段优先保留表达空间。

## 1. Purpose

本规范约束 LLM 和人工为 NBti 报告页创作文案。目标是批量生产时保持统一质量：有传播感，但不牺牲解释；有梗，但不变成攻击；像用户的嘴替，但不误导为诊断或背书。

## 2. Global Voice

必须同时具备：

- 准确：说明的是思维动作，不是人格定罪。
- 有场景：少写抽象词，多写用户能想象的瞬间。
- 有记忆点：标题、短句、分享文案要能被截图。
- 有边界：不写心理诊断、天生适合、名人授权、真实内心。

禁止：

- “你就是某某。”
- “这证明你更高级。”
- “某某认可/授权/推荐了这个结果。”
- “你的真实人格/心理诊断是……”
- 只有“理性、客观、逻辑、温柔、强大”等空词。

## 3. Module Template Rules

每个模块创作时必须先填这 8 项：

```text
模块目的
用户效果
语气
长度
必须包含
禁止包含
好例子
坏例子
```

LLM 不允许只根据“写得有网感”自由发挥。

## 4. Top Header Copy

Purpose:

- 3 秒内让用户知道结果名和类型气质。

Rules:

- 结果名 2-8 个中文字符优先。
- 副标题建议 12-28 个中文字符。
- 副标题用短句并列或一个鲜明判断。
- 不在顶部解释完整理论。

Good pattern:

```text
赛博判官
场面可以糊，逻辑不能糊。
```

Bad pattern:

```text
你的综合人格类型是一种高度理性且拥有复杂批判能力的类型
```

## 5. Share Stage Copy

Purpose:

- 让分享卡像一幕正在发生的小剧场。
- 让用户一眼明白角色为什么要出场。

### 5.1 Scene Prompt

Rules:

- 负责出题，不负责解释人格。
- 建议 2-4 句短句 + 1 个问句。
- 总长建议 45-80 个中文字符。
- 必须有具体冲突、反差或现场感。

Good pattern:

```text
会议开了半小时，结论是“差不多得了”。
方案很热闹，标准还没站起来。
你怎么看？
```

Bad pattern:

```text
面对复杂问题，你展现出理性分析能力。
```

### 5.2 Actor Response

Rules:

- 回应 scene prompt。
- 每句 2-8 个中文字符。
- 3 句左右最佳。
- 可以像短台词、判词、安抚句、推进口号，取决于类型。

DLAH good pattern:

```text
“先审题。”
“再锐评。”
“标准不能软。”
```

Generic bad pattern:

```text
理性
客观
分析
```

### 5.3 Tags / Pills

Rules:

- 每个 2-5 个中文字符。
- 只放可记忆口头禅或思维动作。
- 不重复维度名。
- 不做价值优劣判断。

## 6. Type Intro Copy

Purpose:

- 让用户觉得“这说的是我”，同时理解类型不是诊断。

Rules:

- 标题 8-18 字。
- 正文 60-140 字。
- 先写行为场景，再解释思维动作。
- 允许轻微吐槽，但必须给出正当性。

Good pattern:

```text
你不是爱杠，是受不了问题被糊弄过去。别人说“差不多得了”，你会先问标准、证据和边界。
```

Bad pattern:

```text
你天生尖锐，适合审判别人。
```

## 7. Dimension Copy

Purpose:

- 解释测评值或维度倾向。

Rules:

- 写“倾向”，不写“强弱等级的人格价值”。
- 每条 18-42 字。
- 解释用户如何处理问题。
- tooltip 和 aria-label 应比视觉文案更直白。

Good pattern:

```text
解构力：把一团乱麻拆成问题、证据、标准和行动项。
```

Bad pattern:

```text
你的逻辑比大多数人高级。
```

## 8. Commentary / Sample Copy

Purpose:

- 默认态解释“我为什么这样”。
- cameo/sample 态解释“这个样本如何体现同类思维动作”。

Rules:

- 默认态可以使用第一人称自评。
- 名人或公众人物态优先写成“类型样本”，不要写成真实点评用户。
- 不使用“某某说你……”作为事实。
- 两段正文最佳：第一段点要害，第二段给共鸣或解释。
- 每段建议 35-80 字。

Allowed label:

```text
名人类型
罗永浩型赛博判官
```

Avoid:

```text
罗永浩点评你
罗永浩认可了你的类型
```

### 8.1 Required Two Cameo Samples

Every production report-page case must define exactly two celebrity/public-figure cameo samples, matching the fixed three-image asset set in `report-page-asset-spec.md`.

Required per cameo sample:

```text
publicFigureName
variantId
typeSampleLabel
scenePrompt
actorResponse
tags
commentaryTitle
commentaryBody
shareCopy, if the cameo can be shared directly
safetyLanguage
```

Rules:

- The two public figures must be explicit before Asset Generation / Selection begins.
- Cameo copy must frame the public figure as `类型样本`, `公共场景参考`, or `名场面样本`, not as an endorser, evaluator, or participant.
- The report-type character must remain present in the copy. Do not turn the cameo into a standalone celebrity page.
- Scene prompt must describe a staged situation where the public figure sample and the report-type character can appear together.
- Commentary may explain why the sample is useful for understanding the type, but must not say the public figure recognizes, recommends, authorizes, judges, diagnoses, or speaks to the user.
- If a brand-like object appears in the cameo scene, write it as a generic prop unless the human explicitly approves brand use and the safety review records the reason.

Allowed:

```text
张雪峰型卷王样本
科比型卷王样本
公共场景参考，不代表本人参与或背书
```

Avoid:

```text
张雪峰鼓励你继续卷
科比认可你的曼巴精神
某某给你的卷王结果背书
```

## 9. Share Copy

Purpose:

- 给用户低成本对外表达。

Rules:

- 第一人称。
- 40-90 个中文字符。
- 至少有结果名和一句可传播短句。
- 不出现诊断、授权、优越感。
- variant 用语义命名，例如 `standard`、`meme`、`short`、`cameo`。

Good pattern:

```text
测完 NBti：赛博判官。不吹不黑，纯路人，有一说一。逻辑不崩，场面随便糊。
```

## 10. Error / Feedback Copy

Rules:

- 复制成功：`已复制`
- 复制失败：`复制这段文字：`
- 保存/定位反馈要短，不超过 8 字。
- 不使用戏剧化语言影响可理解性。

## 11. Accessibility Copy

Rules:

- `aria-label` 以功能说明为主，不追求梗。
- 图片 alt 写清主体和用途。
- 避免中英文混杂，除非英文是固定类型名或产品名。

## 12. LLM Copy Review Checklist

提交前检查：

- 是否每个模块都有目的和长度边界。
- 是否出现心理诊断或名人背书。
- 是否把一个类型写成纯攻击/纯美化。
- 场景云是否具体。
- 台词是否回应场景。
- 分享文案是否能单独成立。
- variant 名是否语义化。
