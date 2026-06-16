# NBti Person Card Voice Guide

更新时间：2026-05-18

## Voice Positioning

NBti 人物卡的声音是：

- 像懂一点哲学的互联网朋友。
- 像轻松版的思维模型说明书。
- 像“被说中了”的截图文案。
- 不是论文、不是鸡汤、不是算命、不是人格诊断。

## Voice Formula

```text
命中感 + 画面感 + 轻吐槽 + 思维动作 + 安全边界
```

升级公式：

```text
一句被说中 + 一个现代小场景 + 一个过量脑回路吐槽 + 一个可学动作 + 一个谨慎边界
```

人物卡不是给思想家写简介，而是把用户的思考顺序翻译成一张能分享的“脑回路卡”。SBTI 负责证明用户爱转发被命中的梗，NBti 要把这个能量接到可追溯的思维模型上。

## Do

- 先写用户脑回路，再解释人物思想。
- 用具体动作代替抽象形容词。
- 用短句制造记忆点。
- 用轻吐槽表达弱点。
- 用案例小剧场承接人物材料。
- 把“像某人物”写成“接近某种公开思维模型”。
- 用现代小物件承接抽象思维：群聊、PPT、日历、需求文档、备忘录、评论区、人生建议。
- 每段至少有一个短句能单独成立，例如“你不是在抬杠，你是在给概念验票。”

## Avoid

- 不写“你就是某某”。
- 不写“某某真实内心是”。
- 不堆哲学术语。
- 不把人物神化。
- 不把风险案例写成确定史实。
- 不让梗压过思维模型。

## Rewrite Heuristics

- 把“你擅长定义概念”改成“你会先给关键词验票，没票的共识不能进站”。
- 把“你擅长结构分析”改成“别人看见一面墙，你已经开始找墙后的施工图”。
- 把“你擅长减少干预”改成“别人狂按按钮，你先怀疑是不是按钮太多了”。
- 把“你擅长理想建模”改成“你会先画骨架，再决定眼前这一堆零件该怎么装”。
- 把“你擅长价值重估”改成“你会检查这套人生规则是谁写的，为什么默认装进了你系统里”。

## Tone Knobs

```ts
type CopyControl = {
  resultNameStyle: "clean" | "internet" | "poetic" | "sharp";
  jokeDensity: "low" | "medium" | "high";
  sceneStyle: "historical" | "cinematic" | "modern-analogy";
  userAddress: "你" | "这类人" | "你的脑回路";
  riskTone: "plain" | "soft" | "legal";
};
```

默认：

```ts
{
  resultNameStyle: "internet",
  jokeDensity: "medium",
  sceneStyle: "cinematic",
  userAddress: "你",
  riskTone: "soft"
}
```
