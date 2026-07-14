# Startup Prompt: Editorial Stage Report GSAP Motion

```text
你是接手 NBti 报告页动效实现的前端 agent。请只负责 `editorial-stage-report` 的 GSAP 动效方案落地，不要重新设计 UI，不要重做高保真图，不要改动项目叙事口径。

工作目录：
E:\Project\vision-test

目标工作区：
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\editorial-stage-report

先阅读：
E:\Project\vision-test\nbti\10-workspaces\report-display\PROJECT-BRIEF.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\motion-design-plan.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\editorial-stage-report\README.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\editorial-stage-report\work-brief.md
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\editorial-stage-report\image-to-code-prompt.md

视觉目标图：
E:\Project\vision-test\nbti\10-workspaces\report-display\60-design-workspaces\editorial-stage-report\editorial-stage-report-detailed-design.png

注意：
当前 `editorial-stage-report` 可能还没有已落地的 `web/` 页面。如果没有网页实现，请先不要凭空重做设计；应沿用 `image-to-code-prompt.md` 指定的页面还原方向，在网页结构存在后再接入本动效方案。若你被要求同时完成网页还原和动效，请先完成忠实还原，再做 GSAP 增强。

依赖状态：
GSAP 已安装在：
E:\Project\vision-test\nbti\10-workspaces\report-display\package.json
不要重新安装动效依赖。请基于现有依赖决定最小可行接入方式。如果静态 HTML 不能直接 import 本地 package，请选择对当前项目最小侵入的方式处理，并在交付说明中写清楚。

设计目标：
把 Editorial Stage Report 做成高级编辑报告 + 克制剧场节目单的轻量动效体验。动效语言应像舞台灯光、节目单翻页、票根入座。整体要干净、稳定、有产品感，不要赛博朋克、HUD、glitch、霓虹、游戏 UI。

必须实现的最小闭环：
1. cameo 票根点击动效：票根下压、active 边框/高亮切换、右侧或舞台说明文案平滑替换。
2. 维度行点击动效：当前行高亮，进度条重新拉开，数字短 pulse，解释文案切换。
3. 分享按钮动效：按钮下压，图标轻微弹出，复制成功后文字切换为“已复制”或“已分享”，短暂红色盖章感反馈。
4. reduced motion：尊重 `prefers-reduced-motion: reduce`，关闭位移/旋转/弹性，只保留快速 opacity 或直接状态切换。

推荐增强：
1. 首屏 intro：页面底色和外框淡入，顶部 `NBTI Result Report` 进入，主舞台和聚光圆出现，`赛博判官 / Cyber Judge / DLAH` 优先就位，右侧稀有度/维度/分享按钮依次进入，底部 cameo 票根最后进入。
2. cameo 切换时，舞台主区域不要整张换场，只做聚光圆轻微偏移、说明卡淡出淡入或票根入座感。

实现约束：
- 不改变 `DLAH / 赛博判官 / Cyber Judge` 结果身份。
- 不改变“非心理诊断、非名人背书、非写实名人肖像”的边界。
- 不让名人 cameo 大幅飞入主舞台，避免授权/背书误读。
- 不破坏现有布局、文案结构、可点击区域和响应式。
- 使用 transform/opacity 做动画，避免动画影响 grid/flex 布局尺寸。
- 连续快速点击 cameo 或维度时不能出现 timeline 堆叠、文案错乱或 active 状态错乱。必要时使用 GSAP overwrite、killTweensOf 或简单交互锁。
- 保留键盘可操作；点击状态同步 `aria-pressed` 或可访问 active 状态。

验收方式：
1. 本地打开或启动页面，桌面端和移动端都检查。
2. 测试 cameo：本尊、罗永浩、苏格拉底连续点击。
3. 测试维度：D/L/A/H 连续点击。
4. 测试分享按钮：支持 clipboard 成功与失败降级。
5. 测试 reduced motion。
6. 截图或说明最终预览路径/URL。

交付要求：
- 只提交必要文件变更。
- 最终说明列出改了哪些文件、如何预览、已验证什么、未验证或风险点。
```

