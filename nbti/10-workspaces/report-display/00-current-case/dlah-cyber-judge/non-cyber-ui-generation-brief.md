# DLAH Non-Cyber UI Generation Brief

Updated: 2026-06-28

> 历史生成任务 brief。当前最终口径见 `../../PROJECT-BRIEF.md`；本文件保留用于追溯 E/F/G 方向和图片生成过程。

## Purpose

Generate three new non-cyber UI concept images for the DLAH report page and save them beside the existing four style explorations.

Current thread limitation: image generation was not exposed in the active tool list, so this file is prepared for a fresh thread that should start with image-generation capability enabled.

## Existing Context

Target page:

```text
E:\Project\vision-test\nbti\10-workspaces\report-display\00-current-case\dlah-cyber-judge\index.html
```

Existing generated images live here:

```text
E:\Project\vision-test\nbti\10-workspaces\report-display\00-current-case\dlah-cyber-judge\assets\ui-style-explorations
```

Existing files:

```text
style-a-minimal-editorial-theater.png
style-b-cyber-court-console.png
style-c-paper-puppet-stage.png
style-d-noir-monochrome-drama.png
```

New output files to create:

```text
style-e-editorial-stage-report.png
style-f-paper-puppet-tribunal.png
style-g-modern-theater-system.png
```

Do not read or embed the generated images back into the chat after generation. To avoid large payloads, only verify with file paths, timestamps, and file sizes.

Suggested verification command:

```powershell
Get-ChildItem -LiteralPath 'E:\Project\vision-test\nbti\10-workspaces\report-display\00-current-case\dlah-cyber-judge\assets\ui-style-explorations' |
  Sort-Object LastWriteTime -Descending |
  Select-Object Name,LastWriteTime,Length
```

## Skills To Use

- `imagegen`: generate raster UI concept images and move/copy selected outputs into the workspace.
- `gpt-image-2-style-library`: use `ui-screenshot-system` as the prompt base.
- `product-design:index`, then `product-design:get-context`, then `product-design:ideate`: the brief is already confirmed; proceed directly to image ideation if the fresh thread has image generation available.
- `windows-cn-agent-ops`: use safe PowerShell path handling on Windows.

## Design Brief

Create three high-fidelity UI screenshot concept images for a simplified NBti result report page.

The current page is visually memorable but too busy. The new images should keep the core story while reducing decorative noise, long text, and module count.

Hard constraints:

- Preserve role type: `DLAH / 赛博判官 / Cyber Judge`.
- Preserve celebrity co-performance: Luo Yonghao and Socrates as stylized same-type cameo performers.
- Preserve stage theater: curtain, proscenium, spotlight, actor area, scene card, guest switcher, or ticket metaphor.
- Avoid cyber visual language: no HUD, neon control console, circuit lines, futuristic court, sci-fi dashboard, or gamer UI.
- `Cyber Judge` may remain as the English result name, but the visual style must not be cyberpunk or sci-fi.
- Keep celebrity guests symbolic and stylized; no photorealistic celebrity likeness, no endorsement implication.
- Keep the UI simpler than the current page.
- Use visible text sparingly and make all text readable.
- Do not create browser or device chrome around the mockup.

## Shared Base Prompt

Use this base for all three images, changing only the `Style direction` block.

```text
Use case: ui-mockup
Selected template: ui-screenshot-system
Asset type: simplified desktop report UI concept screenshot
Target dimensions: 1536x960 or 1600x1000, 16:10 landscape, high fidelity product mockup, no browser chrome

Primary request:
Create a simplified and stylized UI redesign concept for an NBti result report page. The result type is "DLAH / 赛博判官 / Cyber Judge". The page should feel like a polished product interface, cleaner and more focused than the current implementation.

Core narrative settings:
- Role type: DLAH / 赛博判官 / Cyber Judge, a sharp but non-diagnostic thinking-style result about examining logic, standards, evidence, and human context.
- Celebrity co-performance: one compact guest cameo area where the main role can appear with two stylized same-type guests: Luo Yonghao and Socrates. Treat them as symbolic cameo performers, not endorsements or factual personality claims.
- Stage theater: the UI uses a simplified theatrical stage metaphor with a curtain or proscenium, spotlight, actor area, scene card, and guest invitation or guest switcher control.

Layout and hierarchy:
- A single main stage/report area dominates the left or center.
- Main visible title: "赛博判官".
- Include result code "DLAH" and subtitle "Cyber Judge".
- Include a compact cameo switcher with labels "本尊", "老罗幕", "苏格拉底幕".
- Include a secondary analysis area with 4 dimension bars: "D 解构 88", "L 逻辑 84", "A 敏捷 91", "H 人文 79".
- Include a compact rarity badge: "S- / 3.7%".
- Include a primary action button: "分享".
- Keep all visible text minimal, large, and readable.

Visual constraints:
- Preserve a UI screenshot feeling: clear grid, usable components, realistic spacing, polished product design.
- Simplify the current page: fewer modules, fewer decorative elements, no long paragraphs.
- Keep the theater metaphor visible but restrained.
- Use stylized original low-poly, paper, silhouette, or abstract character art, not a photorealistic person.
- Cameo guests may appear as symbolic avatars, performer tickets, masks, placards, or simplified stage figures.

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
No cyberpunk aesthetic, no HUD, no neon console, no circuit board lines, no futuristic control room, no gamer UI, no dense paragraphs, no medical diagnosis certificate, no official endorsement badge, no copied SBTI logo, no copied brand UI, no photorealistic celebrity portrait, no exact celebrity likeness, no cluttered dashboard, no tiny unreadable text, no violent courtroom scene, no humiliating caricature, no browser window frame, no watermark.
```

## Style E: Editorial Stage Report

Recommended first choice.

Design description:

A refined editorial report UI that borrows from magazine spreads and theater programs. The interface should feel premium, quiet, and easy to scan. Use a warm white or soft ivory page surface, ink-black typography, a restrained red accent, and a thin teal or cyan data accent only for dimension bars. The stage metaphor should be suggested through flat side curtain bands, a subtle proscenium frame, a circular spotlight behind the character, and ticket-like cameo tabs.

Layout:

- Left two-thirds: main stage/report composition.
- Right one-third: rarity badge and dimension bars.
- Main title is oversized and typographic.
- Character appears as a low-poly or flat illustrated performer inside a spotlight circle.
- Cameo co-performance appears as three clean ticket tabs along the bottom: 本尊, 老罗幕, 苏格拉底幕.
- Use one compact scene card only; no paragraph-heavy quote block.

Style direction prompt:

```text
Style direction:
Editorial Stage Report. Warm ivory background, ink-black Chinese typography, restrained theater-program composition, one mature vermilion accent, thin teal data bars, subtle paper grain, very clean spacing, crisp 8px radius UI components, almost no shadows. The stage is suggested by flat curtain side bands, a simple proscenium line, a soft spotlight circle, and ticket-like cameo tabs. It should feel like a premium magazine report page mixed with a theater program, not a sci-fi interface. Character art is simplified low-poly or flat editorial illustration. Cameo guests are tiny symbolic performer tickets or placards, clearly not photorealistic.
```

Save as:

```text
style-e-editorial-stage-report.png
```

## Style F: Paper Puppet Tribunal

Best for warmth and symbolic celebrity safety.

Design description:

A tactile paper-puppet theater UI. Use layered paper, cut-paper curtains, stage placards, soft shadows, and muted color. The word "Tribunal" here is metaphorical: do not make it a dark courtroom; make it a playful stage where reasoning is performed. This direction should make Luo Yonghao and Socrates feel like small symbolic paper performers or guest cards, reducing endorsement risk.

Layout:

- Main surface resembles a layered paper theater set.
- Character is a paper puppet or low-poly paper figure holding a scale or marker.
- Scene card looks like a paper speech placard.
- Dimensions appear as simple paper strips or ruler-like bars.
- Rarity badge feels like a stamped theater ticket.
- Guest cameo area uses three cut-paper performer cards.

Style direction prompt:

```text
Style direction:
Paper Puppet Tribunal. Soft off-white paper surface, cut-paper curtain pieces, layered paper shadows, handmade stage placards, muted red, teal, charcoal, and warm yellow accents. UI components look like clean digital cards assembled from paper layers, with realistic but subtle paper depth. The Cyber Judge is a charming paper-puppet or low-poly paper performer holding scales and a marker. Luo Yonghao and Socrates cameo as tiny symbolic paper guest performers on a side stage or ticket row. Friendly, tactile, simplified, screenshot-ready, not childish, not sci-fi.
```

Save as:

```text
style-f-paper-puppet-tribunal.png
```

## Style G: Modern Theater System

Best for eventual HTML/CSS implementation.

Design description:

A product-system-first version. It should look like a real report product that happens to use theater cues, rather than an illustration-heavy stage scene. Use a restrained modern UI with generous whitespace, strong grid, clear hierarchy, and minimal ornament. Theater appears through a proscenium header line, a spotlight token, and ticket-like segmented controls.

Layout:

- Single full-width product surface, not a card floating on a decorative background.
- Main content split into a large stage summary area and a compact analytics column.
- Character art is smaller and more integrated, not a huge hero illustration.
- Guest cameo is a segmented control or compact cast row.
- Dimension bars should be the clearest information element after the title.
- Very little texture; rely on typography, spacing, and alignment.

Style direction prompt:

```text
Style direction:
Modern Theater System. Clean contemporary product UI with a light neutral background, generous whitespace, strong grid, compact analytics, and restrained theatrical cues. Use a simple proscenium header line, a soft spotlight token, ticket-like segmented controls, and one elegant accent color paired with teal dimension bars. Minimal shadows, no ornamental clutter, no nested cards. The result should feel closest to an implementable web report interface. Character art is small, stylized, and integrated into the layout. Cameo guests appear as a compact cast row with symbolic avatars or stage tickets.
```

Save as:

```text
style-g-modern-theater-system.png
```

## Fresh Thread Starter Prompt

开新线程时直接使用下面这段中文 prompt。它会明确表达“需要图片生成能力”，并要求下一线程优先调用 `imagegen` 或可用的内置 ImageGen 工具。

```text
我需要你执行一个“产品 UI 视觉探索”的图片生成任务。请优先调用 `imagegen` skill，或任何当前线程可用的内置 ImageGen / 图片生成工具。工作目录是：
E:\Project\vision-test

请先完整阅读这个 brief：
E:\Project\vision-test\nbti\10-workspaces\report-display\00-current-case\dlah-cyber-judge\non-cyber-ui-generation-brief.md

任务：
为 DLAH / 赛博判官 报告页生成 3 张新的高保真 UI 截图式概念图。必须使用 brief 中的 3 个“非赛博”视觉方向：
1. Editorial Stage Report
2. Paper Puppet Tribunal
3. Modern Theater System

重要约束：
- 不要生成或使用赛博朋克、HUD、霓虹控制台、电路线条、游戏 UI、未来法庭、科幻仪表盘等视觉语言。
- `Cyber Judge` 只作为英文结果名保留，不作为赛博风格提示。
- 必须保留三个核心设定：角色类型、名人共演、舞台戏剧。
- 角色类型是：DLAH / 赛博判官 / Cyber Judge。
- 名人共演是：罗永浩和苏格拉底作为风格化、符号化的同类型 cameo 嘉宾。
- 不要暗示名人授权、背书、真实人格、真实内心或心理诊断。
- 不要生成写实名人肖像，也不要追求精确名人 likeness。
- 画面应该比当前页面更简化、更产品化、更清晰，但仍保留舞台/剧场隐喻。

请将 3 张图片保存到：
E:\Project\vision-test\nbti\10-workspaces\report-display\00-current-case\dlah-cyber-judge\assets\ui-style-explorations

必须使用这些文件名：
- style-e-editorial-stage-report.png
- style-f-paper-puppet-tribunal.png
- style-g-modern-theater-system.png

生成并保存后，不要把图片读回聊天，也不要嵌入图片预览，因为大图片 payload 可能超限。只用文件名、修改时间、文件大小做验证并汇报。
```
