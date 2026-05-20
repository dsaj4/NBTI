# Image Asset Generation Flow

更新时间：2026-05-18  
状态：DRAFT

## Purpose

把报告系统和人物卡系统的结构化内容，转成可生成图片的 brief、prompt 和审核说明。

## Flow

```text
ReportPayload / PersonCardDraft / Scene Card
  -> Asset Intent
  -> ImageAssetBrief
  -> Template Selection
  -> Prompt Rendering
  -> Self Review
  -> QA/Safety Review
  -> Frontend / Growth Usage
```

## Step 1: Asset Intent

先确认图片要解决什么问题：

- 分享卡：让用户愿意转发“我像谁”。
- OG 图：让链接预览一眼看懂 NBti。
- 人物视觉：让思想家结果有记忆点。
- 场景卡：让抽象思维动作变成画面。

如果一个素材同时服务多个目标，优先拆成多张图，不要一张图承担所有信息。

## Step 2: Brief Assembly

从上游字段填入：

- `displayName`
- `resultName`
- `tagline`
- `thinkingTags`
- `thinkingMove`
- `signatureScene`
- `isHiddenResult`
- `sourceClaimIds`
- `caseSeedIds`
- `riskNoteIds`

缺失字段时可以用默认占位，但必须在 `qaNotes` 标记。

## Step 3: Template Selection

按素材类型只选一个模板：

- 分享卡：`result-share-card`
- 人物视觉：`person-card-portrait`
- 场景卡：`report-scene-card`
- OG 图：`og-image`

不要把模板混在一起。需要组合视觉时，在单模板里声明“secondary elements”。

## Step 4: SBTI-Style Visual Pass

将 NBti 的内容套入 SBTI 式互联网卡片感：

- 大结果名。
- 小徽章。
- 明亮渐变或边条。
- 有趣但不刺眼的标签。
- 卡片式结构。
- 强截图感。

同时加入 NBti 的差异：

- 更偏“思维动作”，不是“人格 roast”。
- 哲学人物用象征物、场景和动作，不用现代名人照片感。
- 分析可以深一点，但图面文字必须少。

## Step 5: Prompt Rendering

Prompt 应包含：

1. 画面任务。
2. 构图。
3. 主体。
4. 风格。
5. 色彩。
6. 文字布局。
7. 安全约束。
8. 负面约束。

生成 prompt 时应优先用自然语言段落，必要时补 JSON-like 参数块，方便复用。

## Step 6: Self Review

用 `asset-rubric.md` 自评：

- SBTI-like shareability。
- NBti 思维动作清晰度。
- 文本可读性。
- 安全与版权。
- 前端可用性。

未达标只输出 `DRAFT`。

## Step 7: Handoff

交付给下游时必须包含：

- `ImageAssetBrief`
- final prompt
- negative prompt
- 尺寸
- 适用位置
- QA notes
- traceability

图片文件本身如由外部工具生成，需补充生成工具、时间、prompt 版本和审核状态。
