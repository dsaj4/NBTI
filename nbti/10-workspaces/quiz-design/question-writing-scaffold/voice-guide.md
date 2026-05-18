# NBti Question Voice Guide

更新时间：2026-05-18  
状态：DRAFT

## Voice Positioning

NBti 题目的声音是：

- 像一个懂思维模型的朋友在问你“这种局面你会怎么处理？”
- 像轻松版情景判断题。
- 像 SBTI 那样有互联网题感，但比普通梗测试更有测量骨架。
- 不是哲学考试，不是职场测评，不是心理诊断。

## Voice Formula

```text
具体场景 + 一点反差 + 清晰困境 + 四个正当思维动作
```

## Do

- 用具体场景代替抽象提问。
- 用动作动词代替性格形容词。
- 让每个选项都像真实人会做的事。
- 保持选项长度大致相近。
- 在题干里制造轻微画面感，在选项里保留测量清晰度。
- 用日常语言翻译哲学动作。

## Avoid

- 不问“你是否理性/叛逆/深刻”。
- 不问用户懂不懂某个思想家。
- 不直接出现人物名作为选项诱导。
- 不把某个选项写成明显正确答案。
- 不让选项只是段子，没有可评分动作。
- 不使用人格诊断、能力评判或优越感表达。

## Tone Knobs

```ts
type QuestionCopyControl = {
  scenarioStyle: "daily" | "workplace" | "creative" | "relationship" | "internet";
  jokeDensity: "none" | "low" | "medium";
  abstractionLevel: "concrete" | "balanced";
  optionRhythm: "short" | "balanced";
  stakes: "low" | "medium";
};
```

默认：

```ts
{
  scenarioStyle: "daily",
  jokeDensity: "low",
  abstractionLevel: "concrete",
  optionRhythm: "balanced",
  stakes: "medium"
}
```

## SBTI-Inspired Moves

可借鉴：

- “场景突然发生”：群聊炸了、计划塞满了、朋友抛来一句人生建议。
- “现代物件入场”：日程表、群聊、产品需求、购物车、评论区、备忘录。
- “轻微夸张”：把普通反应写得有画面，但不让它变蠢。
- “选项像按钮”：每个选项都是一个可点击的行动，而不是一句抽象声明。

需要克制：

- NBti 不追求纯荒诞。
- 哲学术语只作为后台权重依据，不直接压到用户脸上。
- 梗只能帮助用户进入情境，不能替代测量分歧。
