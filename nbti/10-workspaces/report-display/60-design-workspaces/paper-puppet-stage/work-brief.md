# Work Brief: Paper Puppet Stage

## Goal

基于参考图生成一张更细致的高保真 UI 设计稿图片，用于后续开发 `DLAH / 赛博判官` 报告页。

主参考图：

```text
reference-style-c-paper-puppet-stage.png
```

补充参考图：

```text
reference-style-f-paper-puppet-tribunal.png
```

补充参考图只用于借鉴纸纹、票根和右侧信息区质感，不改变主方向。

## Concept

纸偶剧场 + 手作报告卡。页面像一套纸质舞台装置：幕布、纸牌、票根、标尺条和纸偶演员共同组成报告界面。它应该亲和、手作、清晰，而不是儿童化或杂乱。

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
- 左侧为纸偶舞台主区域，右侧为纸质票据式稀有度和维度分析。
- 主角色站在纸质舞台中，手持天平或记号笔。
- 主标题放在纸牌或舞台标牌上，必须清楚读出 `赛博判官`。
- 底部使用客座同台/演员席：本尊、老罗幕、苏格拉底幕。
- 维度条像纸质标尺或贴纸条，但仍必须清楚显示数值。
- 分享按钮可以像红色戏票或大纸质按钮。

## Visual Direction

- 米白、旧纸、轻纸纹为基底。
- 暗红、墨绿、炭黑、暖黄作为主要色系。
- 使用剪纸幕布、层叠纸影、撕边、票根齿孔、纸质标牌。
- 阴影要服务层次，不要变成脏乱厚重。
- 保持产品截图感：组件边界清楚，文字对齐，信息不拥挤。

## Safety And Copy Rules

- `Cyber Judge` 是英文结果名，不代表赛博视觉。
- 罗永浩、苏格拉底只能作为纸偶 cameo 或票根样本。
- 不生成写实名人肖像，不追求精确 likeness。
- 不暗示授权、背书、真实内心或心理诊断。

## Output Requirements

第一阶段输出：

- 一张细致设计稿图片。
- 文件建议命名：

```text
paper-puppet-stage-detailed-design.png
```

状态：已完成。

第二阶段开发：

- 确定哪些纸质细节需要切图资产，哪些用 CSS 实现。
- 移动端保留主舞台、维度条和 cameo 切换，不强制保留所有纸张装饰。
- 所有按钮和切换项必须有明确交互状态。
- 一个 session 最多读取高保真设计稿 3 次，避免 payload 超限。
