# Image Asset Examples

更新时间：2026-05-18  
状态：DRAFT

## Example 1: Socrates Result Share Card

```ts
const brief = {
  assetType: "result-share-card",
  usageSurface: "share-card",
  size: "4:5",
  subject: {
    personId: "socrates",
    displayName: "苏格拉底",
    resultName: "追问型清醒者",
    tagline: "你不是爱抬杠，你只是不能让一个概念糊着过关。",
    thinkingTags: ["反诘", "定义追问", "原则行动"],
    thinkingMove: "先把关键概念问清楚，再决定要不要站队",
  },
};
```

Prompt direction:

```text
Create a 4:5 shareable result card for NBti. Main title: "追问型清醒者".
Secondary line: "更接近苏格拉底式脑回路".
Use a warm white card on ink-black background, with violet/fuchsia/amber gradient stripe.
Add simple symbols: question mark, speech bubble, small marble column.
Use bold title, small badges, and screenshot-friendly layout.
Do not create a realistic Socrates portrait. Do not imply endorsement or diagnosis.
```

## Example 2: Laozi Report Scene Card

```ts
const brief = {
  assetType: "report-scene-card",
  usageSurface: "report-page",
  size: "16:9",
  subject: {
    personId: "laozi",
    displayName: "老子",
    resultName: "反向松弛大师",
    thinkingMove: "减少强行干预，让系统恢复弹性",
    thinkingTags: ["无为", "留白", "顺势"],
  },
  scene: {
    title: "水处下而不争",
    caseType: "metaphor",
    historicityRisk: "low",
    sceneSymbols: ["water flowing around a hard stone", "empty space in a modern card frame"],
  },
};
```

Prompt direction:

```text
Create a 16:9 report scene card. Show a metaphorical scene of water flowing around a hard stone,
inside a clean digital result-card frame. Add the title "水处下而不争".
SBTI-inspired polished internet card energy, but calmer and more reflective for NBti.
Use cyan/amber accent on warm white and ink black. Make it clearly metaphorical, not a historical event.
```

## Example 3: Hidden Result Share Card

```ts
const brief = {
  assetType: "result-share-card",
  usageSurface: "share-card",
  size: "1:1",
  subject: {
    displayName: "赫拉克利特",
    resultName: "流变捕手",
    tagline: "你不是反复横跳，你只是看见事情一直在变。",
    thinkingTags: ["流变", "张力", "变化"],
    thinkingMove: "在对立和变化里寻找运动逻辑",
    isHiddenResult: true,
  },
};
```

Prompt direction:

```text
Create a 1:1 hidden-result share card for NBti. Add a small badge "隐藏结果".
Main title: "流变捕手". Secondary line: "更接近赫拉克利特式脑回路".
Use dynamic river-line symbols and split-gradient accents, but keep the layout readable.
Do not make it look random or mystical; it should feel like a rare but explainable thinking pattern.
```

## Self Review

以上示例只能作为 `DRAFT`。进入前端或增长物料前，需要按 `asset-rubric.md` 评分并交给 QA/Safety。
