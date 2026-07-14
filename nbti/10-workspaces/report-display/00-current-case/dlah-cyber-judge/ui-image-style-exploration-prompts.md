# DLAH UI Image Style Exploration Prompts

Updated: 2026-06-23

> 历史提示词参考。当前最终口径见 `../../PROJECT-BRIEF.md`；本文件不再作为报告页设计的第一入口。

## Selected Prompt Base

Primary template: `ui-screenshot-system` from `gpt-image-2-style-library`.

Why this base:
- The target output is UI exploration, not a finished character illustration or poster.
- The current page is a report interface with a theatrical result card, cameo states, tabs, action buttons, and a right-side analysis panel.
- The template's strongest constraints are platform, aspect ratio, layout hierarchy, UI chrome, and readable text, which match this task.

Project-local references used:
- `image-asset-system/references/templates/result-share-card.md`
- `image-asset-system/references/templates/report-scene-card.md`
- Current page: `00-current-case/dlah-cyber-judge/index.html`
- Existing visual assets: main Cyber Judge character, Luo Yonghao cameo, Socrates cameo

## Core Settings To Preserve

Always keep these three settings:
- Role type: `DLAH / 赛博判官 / Cyber Judge`, a sharp but non-diagnostic thinking-style result.
- Celebrity co-performance: a same-type guest cameo state with Luo Yonghao and Socrates as stylized public-type samples, not endorsement or factual personality claims.
- Stage theater: the result appears as a simplified theater/court stage, with curtain, spotlight, actor area, scene card, and a guest invitation interaction.

Safety locks:
- Do not imply psychological diagnosis.
- Do not imply celebrity authorization, endorsement, or real inner life.
- Do not use photorealistic modern celebrity portrait likeness.
- Keep celebrity guests symbolic, stylized, and clearly framed as cameo examples.
- Keep text short and readable; avoid paragraphs inside the generated UI.

## Shared Base Prompt

Use this as the stable base for every style variant, then replace only the `Style direction` block.

```text
Use case: ui-mockup
Selected template: ui-screenshot-system
Asset type: simplified web/mobile report UI concept screenshot
Aspect ratio: 16:10 desktop UI screenshot, high fidelity product mockup, no browser chrome

Primary request:
Create a simplified and stylized UI redesign concept for an NBti result report page. The result type is "DLAH / 赛博判官 / Cyber Judge". Keep the page focused, less cluttered, and more graphic than the current implementation.

Core narrative settings:
- Role type: Cyber Judge, a thinking-style character who examines logic, standards, evidence, and human context.
- Celebrity co-performance: one compact "guest cameo" area where the Cyber Judge can appear with two stylized same-type guests: Luo Yonghao and Socrates. Treat them as symbolic cameo performers, not endorsements.
- Stage theater: the UI is a theatrical cyber-court stage, with a simplified curtain or proscenium, spotlight, actor area, scene card, and a small guest-invitation control.

Layout and hierarchy:
- A single main stage card dominates the left or center: title "赛博判官", code "DLAH", subtitle "Cyber Judge".
- Inside the stage card: one clean role character area, one compact speech/scene card, and one cameo switcher with labels "本尊", "老罗幕", "苏格拉底幕".
- A secondary report panel shows 4 dimension bars: "D 解构 88", "L 逻辑 84", "A 敏捷 91", "H 人文 79".
- Include a compact rarity badge: "S- / 3.7%".
- Include a primary action button: "分享".
- Keep visible text minimal and large enough for a product screenshot.

Visual constraints:
- Preserve a UI screenshot feeling: clear grid, usable components, realistic spacing, polished product design.
- Simplify the current page: fewer modules, fewer decorative elements, fewer long text blocks.
- Keep the theater metaphor visible but not noisy.
- Use stylized original low-poly or abstract character art, not a photorealistic person.
- The cameo guests may appear as tiny symbolic avatars, masks, stage placards, or simplified low-poly performers.

Required visible text:
"NBTI Result Report"
"赛博判官"
"Cyber Judge"
"DLAH"
"本尊"
"老罗幕"
"苏格拉底幕"
"D 解构 88"
"L 逻辑 84"
"A 敏捷 91"
"H 人文 79"
"S- / 3.7%"
"分享"

Negative constraints:
No dense paragraphs, no medical diagnosis certificate, no official endorsement badge, no copied SBTI logo, no copied brand UI, no photorealistic celebrity portrait, no exact celebrity likeness, no cluttered dashboard, no tiny unreadable text, no violent courtroom scene, no humiliating caricature, no browser window frame, no watermark.
```

## Style Variant A: Minimal Editorial Theater

```text
Style direction:
Minimal editorial theater UI. Warm white background, ink-black typography, one sharp coral accent, thin cyan data bars, restrained curtain motif as two flat side bands. Very clean magazine-like spacing, large type, almost no shadows, crisp 8px-radius cards. The stage feels like a refined editorial spread rather than a game screen. Character art is reduced to a flat low-poly bust or silhouette inside a spotlight circle. Cameo co-performance appears as two small stage-ticket chips with tiny symbolic portraits.
```

## Style Variant B: Cyber Court Console

```text
Style direction:
Cyber court console UI. Dark graphite base, cyan and amber instrument lights, transparent glass panels, thin circuit-line dividers, compact HUD-like dimension bars, sharp rectangular stage frame. The theater is reinterpreted as a futuristic courtroom control room with a central actor display, evidence card, and guest cameo rail. Keep it elegant, not gamer-chaotic: fewer neon effects, strong contrast, readable components, disciplined grid.
```

## Style Variant C: Paper Puppet Stage

```text
Style direction:
Paper puppet theater UI. Soft off-white paper surface, cut-paper curtains, layered paper shadows, hand-made stage placards, muted red, teal, charcoal, and warm yellow accents. UI components look like clean digital cards made from paper layers. Cyber Judge is a charming low-poly paper puppet holding scales and a marker. Luo Yonghao and Socrates cameo as tiny symbolic paper performers on a side stage. Friendly, tactile, simplified, screenshot-ready.
```

## Style Variant D: Noir Monochrome Drama

```text
Style direction:
Noir monochrome stage drama UI. Mostly black, white, and warm gray with one electric cyan accent and one amber spotlight. Strong theatrical contrast, large title, dramatic spotlight cone, flat curtain silhouettes, simple verdict stamp shapes. The report panel is austere and premium, like a stage program mixed with a modern analytics card. Character is a graphic silhouette or low-poly noir figure, not photorealistic. Cameo co-performance appears as two small illuminated nameplates and symbolic performer shadows.
```

## Generation Notes

Recommended generation set:
- Generate one image per style variant.
- Keep the shared base prompt unchanged.
- Replace only the style block so the comparison isolates visual style, not product structure.
- Use 16:10 or 1536x960/1600x1000 when the model supports custom landscape sizes.
- If generating mobile explorations later, reuse the same base and change aspect ratio to 9:16 with a single-column layout.

QA checklist after generation:
- Is "赛博判官 / Cyber Judge / DLAH" immediately visible?
- Are role type, celebrity co-performance, and stage theater all still visible?
- Is the UI simpler than the current page?
- Are the dimension bars readable?
- Are cameo guests symbolic rather than endorsement-like?
- Is the style difference meaningful across variants?
