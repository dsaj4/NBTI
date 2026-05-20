# Template: OG Image

## Use When

生成站外链接预览图，例如报告页 Open Graph、系列入口分享和官网传播入口。

## Recommended Size

- `1200x630`

## Prompt Template

```text
Create a 1200x630 Open Graph image for NBti.
Usage: link preview for {usageSurface}.

Content:
- Main title: {mainTitle}
- Subtitle: {subtitle}
- Optional result: {displayName} / {resultName}

Composition:
Wide banner layout, very readable at small preview size.
Left side: large title and subtitle.
Right side: abstract result-card stack or symbolic thinking objects.
Use one strong gradient field or accent ribbon, but keep enough contrast for text.
Add small badge: "NBti".
Avoid clutter.

Visual style:
SBTI-inspired OG energy: bold gradient, high contrast, modern web-card polish.
NBti adaptation: cleaner, more cognitive, less chaotic.
Palette: ink black / warm white base, violet-fuchsia-amber gradient accent, small cyan highlights.

Typography:
Required text:
- "{mainTitle}"
- "{subtitle}"
Keep all text large and legible.

Safety:
Do not imply psychological diagnosis, person endorsement, or exact portrait likeness.
Do not copy SBTI logo or exact visual identity.
Do not use long disclaimers inside the image.

Negative prompt:
tiny unreadable text, busy collage, copied SBTI logo, medical certificate, official endorsement,
photorealistic celebrity portrait, low contrast, cluttered UI
```

## Required Brief Fields

- `mainTitle`
- `subtitle`
- `usageSurface`
- `size: 1200x630`

## QA Notes

- OG 图第一目标是链接预览可读，不是信息完整。
- 字数越少越好。
