# DLAH Report Page Concept Workspaces

更新时间：2026-06-28

## Purpose

这里存放 `DLAH / 赛博判官` 报告页的两个入选概念方向。每个方向都是独立工作区，可分别交给 `draw-ui` 继续生成细致设计稿图片，再进入页面开发。

## Concept Text Sources

当前主口径：

```text
nbti/10-workspaces/report-display/PROJECT-BRIEF.md
```

目前报告页概念设计文字稿和规范位置如下：

```text
nbti/10-workspaces/report-display/00-current-case/dlah-cyber-judge/ui-image-style-exploration-prompts.md
nbti/10-workspaces/report-display/00-current-case/dlah-cyber-judge/non-cyber-ui-generation-brief.md
nbti/10-workspaces/report-display/10-specs/report-page-design-spec.md
nbti/10-workspaces/report-display/10-specs/report-page-copy-spec.md
nbti/10-workspaces/report-display/10-specs/report-page-asset-spec.md
nbti/10-workspaces/report-display/10-specs/report-page-agent-workflow-spec.md
```

其中：

- `ui-image-style-exploration-prompts.md`：早期 A-D 四个风格方向与共享提示词基座。
- `non-cyber-ui-generation-brief.md`：非赛博方向 E/F/G 的扩展 brief，包含中文启动 prompt。
- `10-specs/`：正式报告页设计、文案、资产和 agent 工作规范。

## Selected Workspaces

```text
editorial-stage-report/
paper-puppet-stage/
```

两个方向都必须保留：

- 角色类型：`DLAH / 赛博判官 / Cyber Judge`
- 名人共演：罗永浩和苏格拉底作为符号化同类型 cameo 嘉宾
- 舞台戏剧：剧场/幕布/聚光/演员区/客座切换或票根机制

共同禁区：

- 不做心理诊断视觉。
- 不暗示名人授权、背书、参与或真实内心。
- 不生成写实名人肖像或精确名人 likeness。
- 不复制 SBTI 或其它品牌 UI。
- 不把报告页做成密集 dashboard。

## Recommended Workflow

1. 在对应工作区读取 `work-brief.md`。
2. 用 `reference-*.png` 作为视觉参考图。
3. 若还没有高保真设计稿，用 `draw-ui-prompt.md` 生成。
4. 若高保真设计稿已经生成，用 `image-to-code-prompt.md` 启动网页还原。
5. 开发时回读 `PROJECT-BRIEF.md`，只在需要时查 `10-specs/` 细节参考。

## Payload Rule

一个 session 最多读取同一张高保真设计稿 3 次。图片 payload 较大，读取次数应保留给首次理解、关键实现对照和最终 QA 对照。其它确认优先使用文件路径、尺寸、文件大小、局部裁剪或文字说明。
