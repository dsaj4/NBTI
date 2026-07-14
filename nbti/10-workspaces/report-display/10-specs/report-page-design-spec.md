# Report Page Design Spec

更新时间：2026-06-16  
状态：REFERENCE SPEC  
适用范围：报告展示页结构、模块、数据边界、视觉系统、布局、动效、响应式

> 当前主口径见 `../PROJECT-BRIEF.md`。本文是开发和验收时的细节参考；生成概念图或设计稿时不要把所有条目当成硬约束。

## 1. Purpose

报告展示页的目标是把一个 `ReportPayload` 转成用户愿意阅读、理解和分享的结果页。

页面必须同时完成四件事：

1. 让用户立刻知道自己的结果。
2. 解释为什么匹配这个结果。
3. 给出一个能被记住、能被转发的场景化表达。
4. 提供分享、推荐系列、官网承接和安全声明。

`DLAH / 赛博判官` 是当前 canonical case。它可以作为复刻样例，但它的“法庭、判官、开庭、锐评”语言只属于该案例，不能成为所有报告页的通用隐喻。

## 2. Data Boundary

新生产案例必须从以下两类输入渲染：

```text
ReportPayload
CaseManifest
```

`ReportPayload` 提供报告含义：

- `result`
- `modules.heroResult`
- `modules.personCard`
- `modules.whyMatched`
- `modules.dimensionShape`
- `modules.signatureScene`
- `modules.learnableMove`
- `modules.nearbyResults`
- `modules.actions`
- `safety`

`CaseManifest` 提供展示差异：

- theme tokens
- image assets
- copy variants
- scene variants
- share-card variant
- selected/candidate asset ids

当前 canonical case 是 `Legacy Static Case`：页面仍可保留静态写法，后续改动必须朝上述边界迁移。

## 3. Required Page Modules

### 3.1 Top Result Header

Purpose:

- 展示结果名、类型编码、结果一句话。
- 提供主要分享动作和 variant 切换入口。

Rules:

- 结果名必须是第一视觉信号。
- 副标题只能概括类型气质，不写完整分析。
- 顶部操作不超过 2 个主要控件。
- variant 切换不使用 `v1/v2`，使用语义名，例如 `standard`、`meme`、`cameo-socrates`。

### 3.2 Share Stage / Result Card

Purpose:

- 提供截图传播用的结果舞台。
- 让用户看见“场景 -> 角色/人物 -> 反应/台词”的关系。

Canonical model:

```text
Scene Prompt = 出题
Actor Area = 演出
Response / Tags = 说台词或给短判词
```

Rules:

- 场景区负责出题，不负责长解释。
- 演员区必须成为视觉中心。
- 回答/标签必须直接回应场景，不做随机口号池。
- 对非 DLAH 类型，可把舞台隐喻替换为治疗室、会议桌、行动板、关系场等，但三段关系不变。
- 分享舞台内不要塞完整报告正文。

### 3.3 Report Explanation Panel

Purpose:

- 把截图感转成可信报告感。
- 解释类型、维度、场景、风险和行动。

Minimum modules:

```text
typeIntro
dimensionPanel
commentaryOrSceneExplanation
safetyNote
```

Recommended full modules:

```text
typeIntro
whyMatched
dimensionShape
signatureScene
learnableMove
nearbyResults
actions
safetyNote
```

Rules:

- 右侧/下方解释区要比分享卡更稳，少一点梗，多一点解释。
- 维度模块必须说明“倾向”，不写优劣。
- 低置信、边界、隐藏结果必须有状态说明。
- 名人/公众人物内容只能作为类型样本或场景参照，不能写成真实点评或背书。

## 4. Layout

Desktop baseline:

```text
Top Header
Two-column body:
  Left: Share Stage / Result Card
  Right: Report Explanation Panel
```

Mobile baseline:

```text
Top Header
Share Stage
Report Explanation Modules
Actions / Safety
```

Rules:

- 桌面左右布局允许左侧 sticky，但移动端必须取消 sticky。
- 页面模块不允许互相重叠。
- 固定格式区域必须有稳定尺寸，例如 `aspect-ratio`、grid tracks、min/max height。
- 分享卡、按钮、标签和维度行不能因文案切换明显跳动。
- 任何 module heading 不使用 hero 级字号。

## 5. Visual System

Core tokens:

```text
--report-bg
--report-surface
--report-ink
--report-muted
--report-line
--report-accent
--report-accent-2
--report-warn
--report-radius
--report-shadow
```

Rules:

- 默认卡片圆角不超过 8px。
- 页面主题可随类型变化，但布局槽位必须稳定。
- 不使用全页单一色相堆叠。
- 主题符号必须服务类型含义，不做纯装饰。
- 图片主体必须清楚可读，不使用暗、糊、过度裁切的图作为核心信息。

## 6. Motion

Motion purpose:

- 帮助用户理解状态切换。
- 强化“出题 -> 演出 -> 台词/解释”的顺序。

Allowed motion:

- 场景淡入/滑入。
- 演员淡入或轻微缩放。
- 台词 stagger 出现。
- 解释区轻微淡入。
- 拉绳、切幕等案例专属交互。

Rules:

- 动效必须可降级。
- 遵守 `prefers-reduced-motion`。
- 总切换时间建议 300ms 到 900ms；戏剧切幕最多不超过 1400ms。
- 动效不改变阅读顺序，不遮挡正文。

## 7. Accessibility

Rules:

- 所有可点击控件必须是 `button` 或可键盘操作元素。
- 图片必须有语义化 `alt`。
- 状态切换区域使用 `aria-live` 时，只放必要正文。
- `aria-label` 用中文优先，除非是产品固定英文名。
- 颜色不能作为唯一状态提示。
- hover tooltip 必须有 keyboard focus 等价形式。

## 8. Canonical Case Mapping

`DLAH / 赛博判官` 当前映射：

```text
Top Header -> 页面标题、标准版/网感语录版、分享按钮
Share Stage -> card-theater-shell / result-card / judge-flow / actor-area
Scene Prompt -> question-cloud / sceneLines
Actor Area -> hero-lockup or celebrity-scene
Variant Switch -> demoVersionButtons + sceneButtons
Explanation Panel -> result-intro / stat-module / celebrity-commentary
```

后续复刻时复制模块关系，不复制 DLAH 专属措辞。

## 9. Acceptance Criteria

- 至少能渲染常规结果、边界结果、一个带 variant 的案例。
- 页面能从 `ReportPayload + CaseManifest` 推导主要模块。
- 当前 canonical case 可作为 Legacy Static Case 保留。
- 桌面和移动端模块无重叠。
- 分享舞台和解释区职责分明。
- 安全声明可见。
- `node --check` 或等价语法检查通过。
