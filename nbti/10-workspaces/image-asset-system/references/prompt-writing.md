# Image Prompt Writing Guide

更新时间：2026-05-18  
状态：DRAFT

## Prompt Shape

NBti 图片 prompt 使用稳定的 8 段结构：

```text
1. Task
2. Asset context
3. Subject
4. Composition
5. Visual style
6. Typography and text
7. Safety constraints
8. Negative constraints
```

## Prompt Skeleton

```text
Create a {assetType} for NBti, an internet-native thinking-style matching test.
The image is used on {usageSurface}, size {size}.

Subject:
- Person/result: {displayName} / {resultName}
- Tagline: {tagline}
- Thinking move: {thinkingMove}
- Tags: {thinkingTags}

Composition:
{compositionInstruction}

Visual style:
SBTI-inspired internet result-card energy: bold title, small badges, high-contrast rounded card, vivid accent gradient, clean digital UI, screenshot-friendly layout.
Adapt it for NBti: more thoughtful, less pure parody, centered on thinking moves.

Typography:
Required visible text: {requiredText}
Keep text short and readable on mobile.

Safety:
Do not imply psychological diagnosis, real inner life, endorsement, authorization, or exact portrait likeness.
Use symbolic / illustrated / abstract representation when a historical figure is involved.

Negative:
{negativePrompt}
```

## Good Prompt Principles

- 写清素材用途，比泛泛说“做一张好看的图”更重要。
- 图片内文字要少，prompt 里可以长。
- 主体、构图、字体层级、色彩和负面约束都要写出来。
- 人物视觉优先“符号化肖像 + 思维道具”，不要真人照片。
- SBTI 只作为风格能量参考，不作为复制对象。

## Default Negative Prompt

```text
photorealistic celebrity portrait, real-person endorsement, medical diagnosis certificate,
official authorization badge, copied SBTI logo, copied brand UI, dense unreadable text,
political propaganda, demeaning caricature, violent imagery, low-resolution typography
```
