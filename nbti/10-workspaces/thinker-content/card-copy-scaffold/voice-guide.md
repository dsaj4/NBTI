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

## Do

- 先写用户脑回路，再解释人物思想。
- 用具体动作代替抽象形容词。
- 用短句制造记忆点。
- 用轻吐槽表达弱点。
- 用案例小剧场承接人物材料。
- 把“像某人物”写成“接近某种公开思维模型”。

## Avoid

- 不写“你就是某某”。
- 不写“某某真实内心是”。
- 不堆哲学术语。
- 不把人物神化。
- 不把风险案例写成确定史实。
- 不让梗压过思维模型。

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
