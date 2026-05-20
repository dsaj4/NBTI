# NBti Image Voice & Style Guide

更新时间：2026-05-18  
状态：DRAFT

## Visual Positioning

NBti 图片素材的视觉声音是：

- 像 SBTI 一样互联网原生、轻、可分享。
- 像一张结果卡，而不是一张心理测评报告。
- 像“我的脑回路有个画面了”。
- 比纯梗图更克制，有思维动作和来源边界。

## Style Formula

```text
强结果名 + 轻徽章 + 思维动作符号 + 高对比卡片 + 可截图布局
```

## SBTI Reference, Not Copy

可参考 SBTI 的这些视觉动作：

- 渐变：violet / fuchsia / amber 一类高能量 accent。
- 中心大标题：结果名和类型名优先。
- 卡片容器：圆角、边框、阴影、顶部渐变条。
- 小标签：像 badge/pill 一样承载类型、chaos、posting style。
- OG 图：大面积渐变背景 + 少量高可读文字。

NBti 的调整：

- 紫粉橙只做 accent，不让整套图变成单一紫色主题。
- 主色建议加入 ink black、warm white、electric amber、cyan hint，避免一味复制。
- 图面少写“混乱值/人格值”，多写“思维动作/脑回路”。
- 人物用符号化、版画化、抽象肖像，不做写实名人照片。

## Default Style Profile

```ts
type ImageStyleProfile = {
  visualFamily: "sbti-inspired-internet-card";
  baseSurface: "warm-white" | "ink-black";
  accentPalette: ["violet", "fuchsia", "amber", "cyan"];
  typographyMood: "bold-title-plus-small-labels";
  cardShape: "rounded-2xl";
  texture: "clean-digital-with-soft-grain";
  iconLanguage: "simple-symbols-and-thinking-props";
  humorLevel: 3;
  density: "medium";
};
```

## Do

- 让结果名第一眼可见。
- 用一两个符号承载思维动作，例如问号、洞穴影子、水流、墙、价值标签。
- 用短标签而不是长段落。
- 让分享图在手机上也可读。
- 为隐藏结果设计特殊 badge，但不做玄学抽卡感。

## Avoid

- 不用真实历史人物照片式肖像。
- 不堆满哲学术语。
- 不让图像像严肃心理诊断证书。
- 不复制 SBTI 的 logo、品牌名、类型代码体系。
- 不把人物画成“本人发言”或“本人代言”。

## Text Rules

图片内文字最多三层：

1. 主标题：结果名或“你更接近某某式脑回路”。
2. 副标题：短 tagline。
3. 小标签：2-4 个 thinking tags。

长免责声明放页面，不塞进图片。图片可加极短角标：

```text
趣味测试 / 非心理诊断
```
