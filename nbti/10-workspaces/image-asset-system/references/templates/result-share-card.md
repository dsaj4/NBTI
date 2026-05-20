# Template: Result Share Card

## Use When

生成用户完成测试后用于转发的结果分享卡。

## Recommended Sizes

- `1:1`：微信/朋友圈/通用社交图。
- `4:5`：小红书/Instagram。
- `9:16`：故事流。

## Prompt Template

```text
Create a shareable result card for NBti, an internet-native thinking-style matching test.
Size: {size}. Usage: social sharing after a quiz result.

Main result:
- Display name: {displayName}
- Result name: {resultName}
- Tagline: {tagline}
- Thinking tags: {thinkingTags}
- Hidden result: {isHiddenResult}

Composition:
A bold centered result card, rounded-2xl, strong title hierarchy.
Top small badge: "NBti / 思维匹配".
Main title: "{resultName}".
Secondary line: "更接近 {displayName} 式脑回路".
Add 3-4 small pill tags around the title.
Use a thin vivid gradient stripe or halo as accent, not a full copied brand layout.
Leave safe margins for mobile cropping.

Visual style:
SBTI-inspired internet result-card energy: playful, polished, high-contrast, screenshot-friendly.
NBti adaptation: thoughtful, philosophical, symbolic, not a pure meme card.
Color: warm white or ink black base, violet/fuchsia/amber/cyan accents, subtle grain, clean UI shadows.

Symbolic elements:
Include 1-2 simple symbols that represent the thinking move: {thinkingMove}.
Do not create a realistic portrait unless explicitly allowed.

Typography:
Large readable title, short subtitle, tiny corner note "趣味测试 / 非心理诊断".
Do not include long paragraphs.

Safety:
Do not imply the thinker endorsed NBti.
Do not write "你就是 {displayName}".
Do not make it look like a medical, hiring, or psychological diagnosis.
Do not copy SBTI logo, exact UI, or exact brand identity.

Negative prompt:
photorealistic celebrity portrait, medical certificate, official endorsement, copied SBTI logo,
dense text, unreadable small fonts, political propaganda, insulting caricature
```

## Required Brief Fields

- `displayName`
- `resultName`
- `tagline`
- `thinkingTags`
- `thinkingMove`
- `size`
- `isHiddenResult`

## QA Notes

- 主标题必须在手机上可读。
- 如果是隐藏结果，可以加“隐藏结果”badge，但不要做随机抽卡感。
