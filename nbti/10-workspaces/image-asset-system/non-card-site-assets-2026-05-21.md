# Non-Card Site Assets Batch

更新时间：2026-05-21  
状态：DRAFT / generated PNG implementation  
使用位置：`nbti/10-workspaces/frontend/demo-app/public/assets/`

## Intent

本批次生成“除了结果卡以外”的网站填充素材，用于增强首页和报告页的完成度：

- `series-entry-visual`: 首屏数字思维地形背景。
- `report-scene-card`: 报告页思维场景视觉，但以插画场景使用，不作为分享结果卡。
- `symbol-field`: 抽象符号纹理，用于站点环境氛围。

这些素材遵守 NBti 图片系统规则：非诊断、非授权、非真实内心、不生成写实历史人物肖像，不复制 SBTI 品牌。

## Asset Outputs

| Asset | Type | Usage | Size | Frontend path |
|---|---|---|---|---|
| hero terrain | `series-entry-visual` | homepage-series-entry | generated wide bitmap | `/assets/hero-terrain.png` |
| symbol field | `series-entry-visual` | homepage-series-entry | generated square bitmap | `/assets/symbol-field.png` |
| Socrates inquiry scene | `report-scene-card` | report-page | generated 16:9 bitmap | `/assets/report-scenes/socrates-inquiry-scene.png` |
| Laozi water scene | `report-scene-card` | report-page | generated 16:9 bitmap | `/assets/report-scenes/laozi-water-scene.png` |
| Plato cave scene | `report-scene-card` | report-page | generated 16:9 bitmap | `/assets/report-scenes/plato-cave-scene.png` |
| Marx structure scene | `report-scene-card` | report-page | generated 16:9 bitmap | `/assets/report-scenes/marx-structure-scene.png` |
| Nietzsche values scene | `report-scene-card` | report-page | generated 16:9 bitmap | `/assets/report-scenes/nietzsche-values-scene.png` |
| Default thinking scene | `report-scene-card` | report-page fallback | generated wide bitmap | `/assets/hero-terrain.png` |

## Brief Template Used

The batch follows `references/templates/report-scene-card.md` for report scene visuals and the `series-entry-visual` contract from `image-asset.schema.md` for homepage visuals.

## Shared Style Profile

```ts
const styleProfile = {
  visualFamily: "sbti-inspired-internet-card",
  colorMode: "dark",
  accentPalette: ["ink-black", "warm-white", "electric-amber", "cyan", "moss-green"],
  texture: "clean-digital",
  illustrationMode: "abstract-scene",
  humorLevel: 2,
};
```

## Prompt: Hero Terrain

Create a wide homepage series-entry visual for NBti, an internet-native thinking-style matching test.  
Size: 1600x720. Usage: homepage-series-entry.

Composition: abstract digital terrain across the lower half, with moss-green contour hills, dot-matrix topography, a thin amber light path, and small cyan data glints. It should sit behind the hero content and never compete with the start button.

Visual style: thinking terrain archive, refined, dark ink-black background, clean digital UI atmosphere, subtle grain and coordinate feeling. No card UI, no people, no portraits.

Safety: no psychological diagnosis, no person endorsement, no copied SBTI identity.

## Prompt: Symbol Field

Create a subtle abstract symbol field for NBti.  
Size: 900x900. Usage: homepage and report decorative texture.

Composition: sparse grid, question-line curves, coordinate marks, soft cyan and amber strokes, very low opacity. It should behave like an atmospheric texture behind cards and text.

Safety: no readable claims, no logos, no diagnostic symbols.

## Prompt: Report Scene Batch

Create 16:9 report-page scene visuals for NBti. Each scene should explain a thinking move with symbolic objects rather than literal documentary reconstruction.

Scenes:

- Socrates / 概念验票员 / 审判中的自辩: question mark, column fragments, dialogue lines, medium historicity risk, avoid realistic reconstruction.
- Laozi / 低耗系统管理员 / 水处下而不争: water flowing around a hard stone, clear metaphor, calm low-position flow.
- Plato / 洞外建模师 / 洞穴寓言: shadows, cave shape, light turning toward structure, clear metaphor.
- Marx / 墙后施工图读者 / 商品拜物教: warm object surface with relation lines behind it, neutral structure analysis, no propaganda.
- Nietzsche / 人生规则卸载器 / 道德谱系追问: value labels being examined and rewritten, no superiority or violence.

Typography: short scene title only. No paragraphs inside the image.

Negative prompt: photorealistic public figure, exact historical claim, diagnosis certificate, endorsement badge, copied SBTI logo, political propaganda, violent imagery, dense unreadable text.

## QA Notes

- All assets are generated PNG drafts for demo fill, not final published artwork.
- Marx scene is neutral and structural; no mobilization symbols.
- Nietzsche scene focuses on value genealogy; no strong/weak hierarchy visual.
- Socrates scene is symbolic; no claim of exact courtroom reconstruction.
- Laozi and Plato scenes are clearly metaphorical.
- Frontend uses these assets as supporting visuals, while safety copy remains in page text.
