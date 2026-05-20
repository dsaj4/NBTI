# Image Asset System Workspace

更新时间：2026-05-18  
状态：DRAFT

## Agent

Image Asset Agent

## Mission

为 NBti 设计可复用、可审核、可版本化的图片素材生成系统，覆盖报告页人物视觉、思维场景卡、分享卡、OG 图、系列入口图和运营衍生图。

本系统参考：

- `ConardLi/garden-skills` 的 skill 化结构：入口说明 + references 模板库 + 按任务选择模板。
- `quiz-design/question-writing-scaffold` 的写作脚手架结构：voice、patterns、flow、rubric、risk、examples。
- `SBTI` 的视觉方向：互联网原生、强结果卡、渐变能量、清晰层级、可分享。

## Inputs

- `ReportPayload` 或报告系统模块字段。
- `PersonCardDraft`。
- 思维场景卡草稿。
- 系列内容包视觉需求。
- 前端页面与分享规格。
- QA/Safety 风险规则。

## Exploration Outputs

- 图片风格候选。
- 结果分享卡布局候选。
- 人物视觉 prompt 候选。
- 思维场景卡 prompt 候选。
- 隐藏思想家视觉呈现候选。

## Landing Outputs

- `ImageAssetBrief` 契约草案。
- Prompt 模板库。
- 素材生成流程。
- 视觉风格规范。
- 图片审核 rubric。
- 风险规则与反例。
- 5 人 POC 示例。

## Boundaries

- 不使用未经授权的现代肖像、品牌素材、译文排版或版权图片。
- 不生成“真实人物本人授权/代言”的暗示。
- 不把思想家画成心理诊断对象。
- 不复制 SBTI 的品牌、logo、具体类型名或页面文案，只借鉴互联网分享卡语言。
- 首版默认生成 prompt 和素材 brief，不强制接入实时生图 API。

## Files

- `SKILL.md`：面向 agent 的入口工作流。
- `image-asset.schema.md`：图片素材 brief 与输出字段契约。
- `asset-generation-flow.md`：从报告/人物卡到 prompt 的流程。
- `voice-style-guide.md`：NBti 图片视觉语言。
- `risk-rules.md`：版权、人物、安全和误导风险规则。
- `asset-rubric.md`：图片素材评分标准。
- `examples.md`：5 人 POC 示例。
- `references/prompt-writing.md`：通用 prompt 写作方法。
- `references/templates/`：具体图片类型模板。

## First Supported Asset Types

- `result-share-card`：结果分享卡，适合社交转发。
- `person-card-portrait`：非写实人物思维肖像。
- `report-scene-card`：报告页思维场景卡。
- `og-image`：1200x630 Open Graph 图。

## Usage

1. 先读 `SKILL.md` 确认生成模式和模板选择。
2. 根据素材类型打开 `references/templates/` 下对应模板。
3. 填入 `ImageAssetBrief` 字段。
4. 产出 prompt、审核备注和可追溯字段。
5. 用户可见前交给 QA/Safety 审核。
