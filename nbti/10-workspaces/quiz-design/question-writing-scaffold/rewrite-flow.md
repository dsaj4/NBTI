# Rewrite Flow

更新时间：2026-05-18  
状态：DRAFT

## Purpose

本流程用于把 `QuestionBlueprint` 改写为更有趣、更生动、更简单的用户可答题目，同时不改变测量意图。

## Flow

```text
QuestionBlueprint
  -> Measurement Lock
  -> Scenario Selection
  -> Plain-Language Translation
  -> SBTI-Style Vivid Pass
  -> Option Balance Check
  -> Effectiveness Check
  -> Safety Rewrite
  -> Output Draft
```

## Step 1: Measurement Lock

先锁定不可改变的结构：

- targetDimensions
- differentiatesPersonIds
- 每个选项对应的思维动作
- 权重方向
- sourceClaimIds / caseSeedIds

写作过程中不能为了好笑改变这些内容。

## Step 2: Scenario Selection

选择用户熟悉的场景：

- 群聊、评论区、计划会、产品需求、人生建议、合作冲突、日程过载。
- 优先低门槛，不需要学术背景。
- 场景只提供困境，不暗示答案。

## Step 3: Plain-Language Translation

把研究语言翻译成日常动作：

| 研究语言 | 用户语言 |
|---|---|
| 定义优先 | 先问这个词到底指什么 |
| 无为 | 先少做一点，看哪里用力过度 |
| 理念模型 | 画出背后的骨架 |
| 商品拜物教 | 看表面东西背后的流程和关系 |
| 价值重估 | 问这套标准是谁写的 |

## Step 4: SBTI-Style Vivid Pass

增加画面感，但只加在外层表达：

- 加具体物件：日程表、需求文档、群聊、方案、咖啡、备忘录。
- 加轻微反差：别人忙着加规则，你先找哪里该少做。
- 加口语节奏：听起来很顺，但你还没完全买账。

禁止：

- 为了好笑把人物路径写成蠢答案。
- 用夸张词替代真实测量动作。
- 让题干变得太长。

## Step 5: Option Balance Check

检查四个选项：

- 长度是否接近。
- 都是否正当。
- 是否没有明显正确答案。
- 是否没有某个选项因为文案更帅而天然更诱人。
- 是否仍能回到原始权重。

## Step 6: Effectiveness Check

每道题必须通过：

- 维度方向未变。
- 人物区分未变。
- explanationKeys 未变或更清楚。
- 题干没有引入新变量，比如道德高低、知识水平、社交能力。

## Step 7: Safety Rewrite

按 `risk-rules.md` 检查：

- 人物风险。
- 案例类型风险。
- 政治、宗教、诊断、授权、过度断言风险。

## Output Format

```ts
type QuestionRewriteDraft = {
  questionId: string;
  prompt: string;
  options: Array<{
    id: string;
    label: string;
    preservedIntent: string;
    changedFromRaw?: string;
  }>;
  measurementNotes: string[];
  safetyNotes: string[];
  rubricScores: {
    clarity: number;
    vividness: number;
    optionBalance: number;
    measurementFaithfulness: number;
    safety: number;
  };
};
```
