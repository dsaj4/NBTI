# Work Brief: Editorial Stage Report

## Goal

基于参考图生成一张更细致的高保真 UI 设计稿图片，用于后续开发 `DLAH / 赛博判官` 报告页。

参考图：

```text
reference-style-a-minimal-editorial-theater.png
```

## Concept

高级编辑报告 + 剧场节目单。页面不是科幻界面，也不是游戏面板，而是一张能真实落地的产品报告页：大标题清楚、舞台角色醒目、维度信息好读、分享动作明确。

## Required Content

必须出现在设计稿中：

```text
NBTI Result Report
赛博判官
Cyber Judge
DLAH
本尊
老罗幕
苏格拉底幕
D 解构 88
L 逻辑 84
A 敏捷 91
H 人文 79
S- / 3.7%
分享
```

## Layout Requirements

- 桌面 16:10 横版 UI 截图，无浏览器外框。
- 左侧为主要舞台报告区，右侧为稀有度和维度分析区。
- 主标题 `赛博判官` 是第一视觉信号。
- 主角色站在聚光圆或舞台基座中。
- 右侧信息区要比当前页面更简洁，只保留稀有度、四条维度和分享按钮。
- 客座共演区使用底部票根或演员席，不要做成复杂卡片堆叠。
- 场景说明卡只保留 2-3 个短信息点，不放长段落。

## Visual Direction

- 暖白或象牙白页面基底。
- 黑色/深炭文字。
- 成熟朱红作为主强调色。
- 青绿色只用于维度条或小数据强调。
- 卡片圆角保持克制，建议不超过 8px。
- 减少阴影，不做厚重玻璃拟物。
- 舞台感来自扁平幕布边条、细线 proscenium、聚光圆和票根切换。

## Safety And Copy Rules

- `Cyber Judge` 是英文结果名，不代表赛博朋克视觉。
- 罗永浩、苏格拉底只能作为符号化 cameo 样本。
- 不暗示授权、背书、真实内心或心理诊断。
- 不生成写实名人肖像。
- 不把用户写成“高级”“审判别人”或人格诊断。

## Output Requirements

第一阶段输出：

- 一张细致设计稿图片。
- 文件建议命名：

```text
editorial-stage-report-detailed-design.png
```

状态：已完成。

第二阶段开发：

- 根据选定设计稿改造当前静态页面或新建 prototype。
- 桌面和移动端都必须无重叠。
- 维度条和切换按钮可读、可点击、可键盘操作。
- 一个 session 最多读取高保真设计稿 3 次，避免 payload 超限。
