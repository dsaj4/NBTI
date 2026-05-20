# Template: Person Card Portrait

## Use When

为某个思想家结果生成非写实人物主视觉，用于报告页人物卡、结果页顶部或系列人物目录。

## Recommended Sizes

- `1:1`：人物卡头像/目录。
- `4:5`：报告页视觉。

## Prompt Template

```text
Create a symbolic portrait-card visual for NBti.
Size: {size}. Usage: {usageSurface}.

Subject:
- Historical/public-domain thinker model: {displayName}
- Result archetype: {resultName}
- Core thinking move: {thinkingMove}
- Tags: {thinkingTags}

Composition:
A stylized non-photoreal symbolic portrait inside a modern internet result card.
The portrait should feel like a thinking archetype, not an exact likeness.
Frame the figure with 2-3 thinking props or symbols related to {thinkingMove}.
Add a small title block with "{displayName}" and "{resultName}".
Keep a clear card border, soft shadow, and one vivid gradient accent stripe.

Visual style:
SBTI-inspired share-card polish: bold, clean, slightly playful, high readability.
NBti adaptation: classical-symbolic, intellectual but not academic, friendly for young users.
Use warm white / ink black base with violet, fuchsia, amber, and cyan accents.
Illustration mode: semi-flat editorial illustration, soft grain, no realistic skin-detail photo rendering.

Typography:
Required text: "{displayName}", "{resultName}".
Optional small tag: "公开思维模型".
No long text.

Safety:
Do not claim exact historical likeness.
Do not use modern actor likeness, museum statue photo copy, or copyrighted portrait references.
Do not imply authorization or endorsement.
Do not diagnose the user.

Negative prompt:
photorealistic celebrity portrait, exact museum sculpture copy, actor likeness, official endorsement,
medical report, copied SBTI branding, insulting caricature, excessive wrinkles or grotesque exaggeration
```

## Required Brief Fields

- `displayName`
- `resultName`
- `thinkingMove`
- `thinkingTags`
- `sourceClaimIds`
- `riskNoteIds`

## QA Notes

- 肖像必须是“象征化人物视觉”，不是“真实长相复原”。
- 人物风险高时优先用符号/场景替代人脸。
