# GSAP Motion Design Plan

更新时间：2026-06-29

适用范围：

```text
60-design-workspaces/editorial-stage-report/
60-design-workspaces/paper-puppet-stage/
```

本文件只定义动效设计方案和交接规格，不负责具体实现。后续实现 agent 应在现有 UI 还原基础上接入 `report-display/package.json` 中已安装的 `gsap`，不再另行安装动效依赖。

## 1. 总体原则

动效目标不是“炫技”，而是让报告页更像一个可互动的小剧场：用户点击 cameo、维度条或分享按钮时，页面应该给出清楚、轻量、有主题感的反馈。

统一原则：

- 首屏进入：只做一次短开场，让主标题、舞台、右侧解释区依次就位。
- 舞台切换：以 cameo 切换为主，不做整页换场；改变的是舞台焦点、票根状态、说明文案和局部强调。
- 按钮点按：按钮应有明确的 press/release 手感，配合小幅位移、缩放、阴影变化或纸张压痕。
- 维度点选：维度条应重新拉开或被高亮扫过，说明文案轻微替换进入。
- 分享反馈：点击后以“盖章/出票/复制完成”的短反馈表达，不弹出复杂动效。
- 可访问性：保留键盘可操作、`aria-pressed` 或 active 状态；尊重 `prefers-reduced-motion`。

默认节奏：

```text
micro interaction: 0.12s - 0.24s
content swap:       0.22s - 0.42s
stage transition:   0.45s - 0.75s
initial entrance:   0.70s - 1.10s
```

默认 ease：

```text
press:      power2.out
release:    back.out(1.4) 或 elastic.out(1, 0.5)，谨慎使用
swap out:   power2.in
swap in:    power3.out
paper move: power1.inOut
```

## 2. Shared Motion Architecture

后续实现建议建立一个小型 motion controller，而不是把动画散落在每个 click handler 里。

建议状态：

```text
activeCameo: self | luo | socrates
activeDimension: D | L | A | H
isSharing: boolean
motionEnabled: boolean
```

建议 timeline：

```text
introTimeline
switchCameoTimeline(nextCameo)
switchDimensionTimeline(nextDimension)
buttonPressTimeline(button)
shareFeedbackTimeline(button)
```

实现边界：

- 先更新 active class / `aria-pressed`，再播放视觉反馈，避免屏幕阅读器和键盘状态滞后。
- 文案替换时使用“旧内容淡出 -> 替换 textContent -> 新内容淡入”的短序列。
- 所有位移和缩放使用 `transform`，避免影响布局。
- 首屏和切换动效只作用于可见模块，不要动画化整页 `body` 的尺寸、滚动或 grid 布局。
- 动画期间可以暂时禁用重复点击，或用 GSAP overwrite 取消旧 timeline，避免连点堆叠。

## 3. Editorial Stage Report

定位：高级编辑报告 + 克制剧场节目单。动效应更像“舞台灯光、节目单翻页、票根入座”，整体干净、稳定、有产品感。

### 首屏进入

顺序：

1. 页面底色和外框淡入。
2. 顶部 `NBTI Result Report` 轻微从左上进入。
3. 主舞台框、幕布边条和聚光圆先出现。
4. 主角色和 `赛博判官 / Cyber Judge / DLAH` 进入，标题优先级最高。
5. 右侧稀有度、类型解读、维度条、分享按钮依次进入。
6. 底部 cameo 票根最后进入，当前 `本尊` 票根被选中。

建议表现：

- 幕布只做 8-16px 的轻微横向展开，不做大开大合。
- 聚光圆用 opacity 和 scale 从 0.96 到 1。
- 维度条初次进入时从 0 拉到对应百分比，交错延迟 0.05s。

### Cameo 切换

点击 `本尊 / 罗永浩 / 苏格拉底` 票根时：

1. 被点击票根下压 2-4px，释放后升起并成为 active。
2. 旧票根 active 边框收回，新票根边框绘出或淡入。
3. 舞台主区域不整张替换，只改变局部焦点：聚光圆轻微偏移到对应 cameo 方向，标题/说明卡淡出再淡入。
4. 右侧类型解读区更新 kicker、标题、正文。

不要做：

- 不要让名人头像大幅飞入主舞台，避免 cameo 被误解为授权或背书。
- 不要使用强烈 neon、glitch、HUD 扫描等赛博朋克语言。

### 维度点选

点击 D/L/A/H：

1. 当前行背景从暖白过渡到轻微强调色底。
2. 数字可做一次 0.96 -> 1.04 -> 1 的短 pulse。
3. 条形进度重新从 0 或 70% 拉到目标值，时长 0.35s 左右。
4. 类型解读区替换为该维度的短解释。

### 分享按钮

点击分享：

- 按钮下压，图标轻微向右上弹出。
- 成功复制后按钮文字切到“已复制”或“已分享”，同时出现一次 0.3s 的红色盖章感反馈。
- 1.3s 后恢复原文案。

## 4. Paper Puppet Stage

定位：纸偶剧场 + 手作报告卡。动效应像“纸片被按下、票根滑动、纸尺展开、盖章落下”，可以比 Editorial 更活泼，但仍要清晰、亲和、产品化。

### 首屏进入

顺序：

1. 纸张背景淡入，整体 report board 轻微从下方进入。
2. 顶部纸标牌从左侧滑入并有 1-2deg 的轻微回正。
3. 舞台图片/舞台框出现，幕布和纸偶以非常小的 parallax 就位。
4. 稀有度票据从右侧短距离滑入。
5. 维度尺逐条展开。
6. cameo 票根从下方错位进入，active 票根上提。

建议表现：

- 位移幅度保持 8-28px，旋转控制在 1-3deg。
- 纸张元素可以使用轻微 rotation，但文字容器不要长时间倾斜，避免影响阅读。
- 大图 `paper-stage-art.png` 不需要被频繁整体动画化；优先动画其外层框、聚光遮罩、票根和说明区。

### Cameo 切换

点击 cameo 票根时：

1. 票根先下压，active 票根上提并轻微 rotate。
2. 舞台框可做一次短暂“纸层抖动”：x/y 1-3px、rotation 0.4deg 内，时长不超过 0.18s。
3. 信息票据内容用翻纸感替换：旧内容 opacity 0、y 6；新内容 opacity 1、y 0。
4. 如果后续有不同 cameo 舞台素材，可以将舞台素材切换设计成“纸幕遮挡 -> 图片替换 -> 纸幕移开”；当前已有实现只有一张主舞台图时，不强求换图。

不要做：

- 不要做儿童化弹跳或夸张摇摆。
- 不要让整个页面像卡牌游戏翻牌。
- 不要让 cameo 人物进入真实肖像化表达。

### 维度点选

点击维度尺：

1. 纸质行被按下，左侧字母标签轻微向内压。
2. 进度条像纸尺被拉开，从左至右展开。
3. 数字做一次短 pulse，颜色保持原维度色。
4. 说明票据更新为维度解释。

### 分享按钮

点击分享：

- 按钮下压并回弹。
- 分享图标可以做一次三点扩散或小纸片飞出，但时长控制在 0.45s 内。
- 复制成功反馈优先使用“盖章”视觉：文字切换为“已复制”，按钮上方或内部出现短暂 stamp overlay。

## 5. Reduced Motion

当用户系统设置 `prefers-reduced-motion: reduce`：

- 禁用首屏入场位移、旋转和弹性。
- 保留 opacity 变化，时长控制在 0.12s 以内。
- 维度条可以直接设置到目标宽度，不做拉伸动画。
- 点击反馈只保留 active 状态和文本反馈。

## 6. Acceptance Criteria

后续实现完成后至少验证：

- 两个工作区都能保留原有点击功能：cameo 切换、维度切换、分享按钮。
- 连续快速点击 cameo 或维度不会出现文案错乱、active 状态错乱或动画堆叠。
- 键盘 Tab 能到达所有按钮，Enter/Space 触发后视觉状态一致。
- 桌面和移动端没有因动画产生布局跳动或文字重叠。
- `prefers-reduced-motion` 下没有明显位移/旋转动画。
- 动效不改变项目边界：非心理诊断、非名人背书、非写实名人肖像。

## 7. Implementation Handoff Notes

优先实现顺序：

1. `paper-puppet-stage/web`：已有静态网页，先做 GSAP 增强最容易验收。
2. `editorial-stage-report`：待网页还原后，再按本文件同一套状态和 timeline 接入。

建议后续 agent 先做最小闭环：

```text
button press feedback
active cameo ticket motion
info ticket text swap
dimension bar replay
share success feedback
reduced-motion fallback
```

完成最小闭环后，再加首屏 intro 和纸张/幕布细节。
