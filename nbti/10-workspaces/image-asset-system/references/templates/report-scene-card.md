# Template: Report Scene Card

## Use When

为报告页中的“思维场景卡”生成视觉，让用户看到某种思维动作如何发生。

## Recommended Sizes

- `16:9`：报告页横向模块。
- `4:5`：移动端报告卡。

## Prompt Template

```text
Create a report scene card for NBti.
Size: {size}. Usage: report page scene module.

Scene context:
- Thinker model: {displayName}
- Result name: {resultName}
- Scene title: {sceneTitle}
- Case type: {caseType}
- Historicity risk: {historicityRisk}
- Thinking move: {thinkingMove}

Composition:
Show a symbolic scene that explains the thinking move, not a literal documentary reconstruction.
Use a card-like layout with a cinematic central scene and a small label area.
Include 1-2 clear visual metaphors from the case:
{sceneSymbols}
Keep the image clean enough to sit beside text on a report page.

Visual style:
SBTI-inspired digital card energy: vivid accent, clean framing, strong crop, shareable.
NBti adaptation: reflective, clever, slightly cinematic, not too chaotic.
Use warm white or ink black UI frame, with gradient accent edge in violet/fuchsia/amber/cyan.

Typography:
Required visible text: "{sceneTitle}".
Optional small text: "{resultName}".
No paragraphs.

Safety:
If caseType is metaphor, make the scene clearly metaphorical.
If caseType is textual-example, make it feel like a conceptual illustration.
If historicityRisk is medium or high, avoid definitive historical realism.
Do not infer the thinker's real inner life.
Do not imply authorization.

Negative prompt:
documentary reconstruction, exact historical claim, photorealistic public figure, dense text,
medical diagnosis, propaganda poster, copied SBTI brand, violent or humiliating imagery
```

## Required Brief Fields

- `sceneTitle`
- `caseType`
- `historicityRisk`
- `thinkingMove`
- `caseSeedIds`
- `sourceClaimIds`

## QA Notes

- `metaphor` 不能画成真实事件。
- `textual-example` 优先概念化表达。
- 风险场景不做主视觉，除非 QA/Safety 批准。
