# Startup Prompt: Paper Puppet Stage GSAP Motion

```text
你是接手 NBti 报告页动效实现的前端 agent。请只负责 `paper-puppet-stage` 的 GSAP 动效增强，不要重新设计 UI，不要重做高保真图，不要改动项目叙事口径。

工作目录：
E:\Project\vision-test

目标工作区：
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage

先阅读：
E:\Project\vision-test\nbti\10-workspaces\report-display\PROJECT-BRIEF.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\motion-design-plan.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\README.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\work-brief.md

现有网页入口：
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\web\index.html
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\web\styles.css
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\paper-puppet-stage\web\script.js

依赖状态：
GSAP 已安装在：
E:\Project\vision-test\nbti\10-workspaces\report-display\package.json
不要重新安装动效依赖。请基于现有依赖决定最小可行接入方式。如果静态 HTML 不能直接 import 本地 package，请选择对当前项目最小侵入的方式处理，并在交付说明中写清楚。

设计目标：
把当前纸偶剧场静态页增强为轻量、亲和、手作感的互动剧场。动效语言应像纸片被按下、票根滑动、纸尺展开、盖章落下。不要儿童化，不要夸张弹跳，不要把整页做成卡牌游戏翻牌。

必须实现的最小闭环：
1. cameo 票根点击动效：下压、active 票根上提、旧 active 状态退出、新 active 状态进入。
2. 信息票据切换动效：旧 kicker/title/body 淡出并轻微下移，替换文案后新内容淡入归位。
3. 维度行点击动效：行被按下、左侧字母标签轻压、进度条重新拉开、数字短 pulse。
4. 分享按钮动效：按钮下压回弹，成功复制后显示“已复制”反馈，并有短暂盖章感或出票感。
5. reduced motion：尊重 `prefers-reduced-motion: reduce`，关闭位移/旋转/弹性，只保留快速 opacity 或直接状态切换。

可选增强：
1. 首屏 intro：纸张背景、标题纸标牌、舞台框、稀有度票据、维度尺、底部票根按顺序轻量进入。
2. 舞台框轻微纸层抖动：仅在 cameo 切换时 x/y 1-3px、rotation 0.4deg 内，时长不超过 0.18s。

实现约束：
- 不改变 `DLAH / 赛博判官 / Cyber Judge` 结果身份。
- 不改变“非心理诊断、非名人背书、非写实名人肖像”的边界。
- 不破坏现有布局、文案结构、可点击区域和响应式。
- 使用 transform/opacity 做动画，避免动画影响 grid/flex 布局尺寸。
- 连续快速点击 cameo 或维度时不能出现 timeline 堆叠、文案错乱或 active 状态错乱。必要时使用 GSAP overwrite、killTweensOf 或简单交互锁。
- 保留键盘可操作；点击状态同步 `aria-pressed` 或可访问 active 状态。

验收方式：
1. 本地打开或启动页面，桌面端和移动端都检查。
2. 测试 cameo：本尊、老罗幕、苏格拉底幕连续点击。
3. 测试维度：D/L/A/H 连续点击。
4. 测试分享按钮：支持 clipboard 成功与失败降级。
5. 测试 reduced motion。
6. 截图或说明最终预览路径/URL。

交付要求：
- 只提交必要文件变更。
- 最终说明列出改了哪些文件、如何预览、已验证什么、未验证或风险点。
```

