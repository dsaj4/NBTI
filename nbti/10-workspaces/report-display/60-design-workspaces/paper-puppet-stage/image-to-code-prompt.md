# Image To Code Prompt: Paper Puppet Stage

```text
请调用 [$draw-ui](E:\Project\vision-test\.codex\skills\draw-ui\SKILL.md) 和 [$product-design:index](C:\Users\Administrator\.codex\plugins\cache\openai-curated-remote\product-design\0.1.47\skills\index\SKILL.md)，把一张高保真 UI 设计稿还原成网页。

工作目录：
E:\Project\vision-test

请先阅读：
E:\Project\vision-test\nbti\10-workspaces\report-display\PROJECT-BRIEF.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\README.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\work-brief.md

视觉目标图：
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\paper-puppet-stage-detailed-design.png

任务：
将这张 Paper Puppet Stage 高保真设计稿还原成响应式网页。优先忠实还原首屏桌面效果，再补移动端适配。页面应该是 NBti 的 DLAH / 赛博判官 / Cyber Judge 报告页，保留角色类型、名人共演、舞台戏剧三个核心设定。

重要流程：
- 先用 Product Design 的 get-context 播放并确认 brief；已有视觉目标图，不要重新做三张视觉探索。
- 然后按 Product Design image-to-code 流程实现网页。
- 使用 draw-ui 的 HTML 还原策略：布局、文字、按钮、维度条、切换控件优先代码化；纸纹、剪纸幕布、纸偶角色、复杂票根边缘、拟物阴影等难稳定复刻的元素可以素材化。
- 不要使用纯占位框替代参考图里的关键视觉。
- 不要把页面做成赛博朋克、HUD、霓虹控制台、科幻法庭或游戏 UI。
- 不要儿童化、杂乱或黑暗审判化。
- 罗永浩和苏格拉底只作为符号化纸偶 cameo 样本，不要写实肖像或背书感。

Payload 规则：
一个 session 最多读取 `paper-puppet-stage-detailed-design.png` 3 次。读取次数用于：首次理解、关键实现对照、最终 QA 对照。不要反复把整张图读进聊天；其它检查请使用局部裁剪、浏览器截图、文件尺寸或文字差异清单。

交付：
- 生成可本地打开或运行的网页实现。
- 保留必要交互：分享按钮、cameo 切换/票根状态、维度信息展示。
- 完成后给出本地预览路径或 URL。
```

