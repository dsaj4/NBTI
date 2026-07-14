# Paper Puppet Stage Workspace

## Intent

把 `style-c-paper-puppet-stage.png` 发展成更细致、可开发的报告页设计稿。这个方向偏纸偶剧场 + 手作报告卡，优先追求亲和、记忆点和安全的名人 cameo 表达。

## Files

```text
reference-style-c-paper-puppet-stage.png
reference-style-f-paper-puppet-tribunal.png
paper-puppet-stage-detailed-design.png
work-brief.md
draw-ui-prompt.md
image-to-code-prompt.md
```

`reference-style-c-paper-puppet-stage.png` 是主参考。`reference-style-f-paper-puppet-tribunal.png` 只作为补充参考，可借鉴其更细的纸纹和票据质感，但不改变最终方向名称。

## Current Progress

- 概念参考图：已准备。
- 高保真设计稿：已生成，文件为 `paper-puppet-stage-detailed-design.png`。
- 早期修正版保留：`paper-puppet-stage-detailed-design-before-type-text.png`。
- 下一步：把高保真设计稿还原为响应式网页。

## Best For

- 作为更有情绪和传播感的备选方向。
- 让名人共演以纸偶/票根/舞台剪影表达，降低写实风险。
- 强化 NBti 的“互联网轻报告”质感。

## Development Bias

开发时接受部分复杂视觉素材化：

- 页面结构、文字、维度条、按钮用 HTML/CSS。
- 纸纹、剪纸幕布、纸偶主角、票根边缘可用图片资产辅助。
- 不强求所有纸张细节纯 CSS 复刻。

## Payload Rule

一个 session 最多读取 `paper-puppet-stage-detailed-design.png` 3 次。读取次数用于首次理解、关键实现对照和最终 QA 对照；避免反复把整张图片读入对话。
