# Editorial Stage Report Workspace

## Intent

把 `style-a-minimal-editorial-theater.png` 发展成更细致、可开发的报告页设计稿。这个方向偏高级编辑排版 + 剧场节目单，优先追求清晰、产品感和传播截图感。

## Files

```text
reference-style-a-minimal-editorial-theater.png
editorial-stage-report-detailed-design.png
work-brief.md
draw-ui-prompt.md
image-to-code-prompt.md
```

## Current Progress

- 概念参考图：已准备。
- 高保真设计稿：已生成，文件为 `editorial-stage-report-detailed-design.png`。
- 下一步：把高保真设计稿还原为响应式网页。

## Best For

- 作为最终页面落地方向的首选。
- 保留舞台戏剧感，但减少装饰负担。
- 用更稳定的报告页结构承接后续 HTML/CSS 开发。

## Development Bias

开发时优先用真实 UI 结构实现：

- 标题、维度条、稀有度、按钮、票根切换用 HTML/CSS。
- 主角色和 cameo 人物可以继续使用图片资产。
- 幕布、聚光、票根边缘可用 CSS 简化，不追求逐像素复刻。

## Payload Rule

一个 session 最多读取 `editorial-stage-report-detailed-design.png` 3 次。读取次数用于首次理解、关键实现对照和最终 QA 对照；避免反复把整张图片读入对话。
