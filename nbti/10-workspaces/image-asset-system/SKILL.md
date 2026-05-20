---
name: nbti-image-asset-system
description: 为 NBti 生成图片素材 brief、prompt 和审核说明。适用于结果分享卡、人物视觉、思维场景卡、OG 图和系列入口视觉。默认只生成可审核 prompt，不直接调用实时生图 API。
---

# NBti Image Asset System

这是 NBti 的图片素材生成技能入口。它的目标不是“随手出一张好看的图”，而是把报告、人物卡和系列内容稳定转译成可生成、可复用、可审核的图片素材 brief。

## 运行模式

首版支持三种模式，参考 garden-skills 的模式感知思路：

| 模式 | 触发条件 | 行为 |
|---|---|---|
| Mode A · Host Image Tool | 当前宿主有图片生成工具，且用户明确要出图 | 先生成 prompt brief，再交给宿主图片工具 |
| Mode B · Prompt Library | 用户要素材系统、模板或 prompt | 只生成结构化 prompt 和审核说明 |
| Mode C · Review/Rewrite | 已有 prompt 或图片 brief 需要审核 | 按 rubric/risk rules 评估并改写 |

当前工作区默认 Mode B。除非用户明确要求出图，否则不要调用图片生成工具。

## Skill 结构

- `image-asset.schema.md`：素材 brief 与输出契约。
- `asset-generation-flow.md`：端到端流程。
- `voice-style-guide.md`：视觉风格和 SBTI 借鉴边界。
- `risk-rules.md`：版权、人物、误导、诊断风险。
- `asset-rubric.md`：评分标准。
- `examples.md`：5 人 POC 示例。
- `references/prompt-writing.md`：通用 prompt 组装规则。
- `references/templates/`：按素材类型拆分的 prompt 模板。

## 模板选择

只读取当前任务最贴近的模板，不一次性加载所有模板：

| 用户需求 | 模板 |
|---|---|
| 结果分享卡、朋友圈/X/小红书转发图 | `references/templates/result-share-card.md` |
| 人物卡主视觉、思想家结果头像 | `references/templates/person-card-portrait.md` |
| 报告页思维场景图 | `references/templates/report-scene-card.md` |
| 链接预览、站外分享 OG 图 | `references/templates/og-image.md` |

## Prompt Contract

每次生成图片 prompt 时必须包含：

- 素材类型：`assetType`
- 使用位置：`usageSurface`
- 目标尺寸：`size`
- 人物/结果字段：`personId`、`displayName`、`resultName`、`tagline`
- 思维动作：`thinkingMove`
- 视觉风格参数：`styleProfile`
- 文字约束：哪些文字必须出现、哪些不要出现在图里
- 安全边界：非诊断、非授权、非真实内心、非现代肖像
- 追溯字段：`sourceClaimIds`、`caseSeedIds`、`riskNoteIds`

## SBTI-Inspired Visual Moves

可以借鉴：

- 强结果卡中心：人物/类型名第一眼可见。
- 大标题 + 小徽章 + 标签胶囊。
- 互联网原生的轻微夸张感。
- 渐变边条、亮色 accent、卡片阴影。
- 适合截图转发的竖版/方版构图。

必须克制：

- 不复制 SBTI logo、类型名、具体配色比例或页面文案。
- NBti 不做纯荒诞人格图，必须保留“思维动作”和“公开材料抽象”。
- 图片不要做成严肃心理测评报告。

## 输出格式

```ts
type ImagePromptOutput = {
  brief: ImageAssetBrief;
  prompt: string;
  negativePrompt: string[];
  qaNotes: string[];
  traceability: {
    sourceClaimIds: string[];
    caseSeedIds: string[];
    riskNoteIds: string[];
  };
};
```

## 何时提问

只有在以下信息缺失且会显著影响结果时提问：

- 不知道素材类型。
- 不知道目标平台或尺寸。
- 不知道要展示哪个人物/结果。
- 用户要求生成真实人物肖像或现代版权形象。
- 用户要求图中文字很多，可能影响可读性。

其它情况优先使用默认值继续。
