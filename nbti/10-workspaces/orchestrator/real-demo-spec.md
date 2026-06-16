# NBti Real Demo Specification

更新时间：2026-05-21  
负责人：Orchestrator Agent  
状态：FROZEN BASELINE  
目标阶段：真实 demo 跑通

## 0. Baseline Decision

本规格在 2026-05-21 固化为真实 demo 阶段执行基线。

后续网站设计开发者、backend-data、qa-safety 可以在实现中补充细节，但不得改变以下硬边界：

- demo 唯一内容入口是 `nbti/30-series-packs/thinkers-poc/series-pack.json`。
- demo 目标是本地可操作闭环，不是生产上线。
- demo 不接入真实登录、支付、公开 CMS 或外部生成服务作为阻塞项。
- 用户可见表达必须保留“公开思维模型匹配，不是心理诊断”的安全口径。
- 推荐入口只收集灵感，不自动生成或公开新系列。

## 1. Demo Goal

真实 demo 的目标是把当前 `thinkers-poc` 统一内容包跑成一个本地可操作的端到端用户闭环。

用户应能够：

1. 打开 demo 入口。
2. 看到思想家系列说明和开始测试按钮。
3. 完成 8 道题。
4. 基于 `30-series-packs/thinkers-poc/series-pack.json` 计算 `ScoreResult`。
5. 基于同一内容包生成 `ReportPayload`。
6. 在报告页看到主结果、为什么像、思维形状、场景卡、可带走动作、相邻结果。
7. 触发分享、官网跳转、推荐新系列入口。
8. 在本地事件记录中看到开始、答题、完成、报告浏览、分享、官网点击、推荐提交等事件。

真实 demo 不是生产上线，不要求真实登录、支付、CMS、真实图片生成、真实后台管理，也不承诺人物智能体能力。

## 2. Non-Goals

- 不扩展到 12+6 全量人物池。
- 不做多系列公开自动生成。
- 不做真实用户账号体系。
- 不采集敏感个人信息。
- 不接入真实支付。
- 不把图片素材生成接入外部模型作为阻塞项。
- 不把 `DRAFT/WARN` 内容包标记为 `LIVE`。

## 3. Demo Completion Definition

一个真实 demo 被视为跑通，必须满足：

| Area | Completion Criteria |
|---|---|
| 内容包 | demo 只读取 `30-series-packs/thinkers-poc/series-pack.json`，不直接读取 quiz/person/report 散落 fixture |
| 测试流程 | 用户可完成 8 题，缺题、未知选项有可恢复错误 |
| 评分 | `scoreAnswers(seriesPack, answers, seriesPack.scoring)` 正常返回 |
| 报告 | `generateReportPayload` 可由同一个 `seriesPack` 输入生成完整报告 |
| 页面 | 首页、测试页、报告页、推荐入口在桌面和移动宽度可用 |
| 分享 | 分享动作至少能生成分享文案/分享卡预览，不要求系统级原生分享 |
| 官网承接 | 官网链接固定指向 `http://visiontreeai.com/`，可点击并记录事件 |
| 推荐入口 | 用户可提交推荐系列灵感，默认匿名，字段限长 |
| 事件 | 本地记录核心事件，不包含敏感个人信息 |
| QA | 有一份 demo release gate 检查记录，明确 blockers/warnings |
| 验证 | scoring 测试、report 测试、demo smoke test、基础移动端截图检查通过 |

## 4. Architecture

真实 demo 采用轻量模块化单体：

```mermaid
flowchart TD
  SP["SeriesPack\n30-series-packs/thinkers-poc/series-pack.json"] --> Runtime["Demo Runtime Adapter"]
  Runtime --> Quiz["Quiz UI"]
  Quiz --> Answers["Answer State"]
  Answers --> Scoring["scoreAnswers"]
  Scoring --> ScoreResult["ScoreResult"]
  ScoreResult --> Report["generateReportPayload"]
  Report --> ReportPayload["ReportPayload"]
  ReportPayload --> ReportUI["Report UI"]
  ReportUI --> Actions["Share / VisionTree / Recommend"]
  Actions --> Events["Local Event Store"]
```

推荐落地方式：

- `frontend` 负责 demo UI 和页面状态。
- `scoring-system` 继续提供纯评分函数。
- `report-system` 继续提供报告 payload 生成函数。
- `backend-data` 首轮只做本地 JSON/内存事件记录或 mock API。
- `qa-safety` 基于真实 demo 页面和内容包做 release gate。

## 5. Source of Truth

真实 demo 的唯一内容入口：

```text
nbti/30-series-packs/thinkers-poc/series-pack.json
```

允许 demo runtime 引用：

- `nbti/10-workspaces/scoring-system/src/scoring.js`
- `nbti/10-workspaces/report-system/src/report.js`

不允许页面或 runtime 直接读取：

- `quiz-design/machine-readable/thinkers-poc-weighted-pack.json`
- `report-system/fixtures/thinkers-poc-report.js`
- `thinker-content/person-card-system/drafts/*`

这些上游材料必须先进入 `SeriesPack`。

## 6. Demo Pages

### 6.1 Home / Entry

Must include:

- 系列名称：思想家系列 POC。
- 一句话说明：测的是公开思维模型倾向，不是心理诊断。
- 开始测试按钮。
- VisionTree 承接说明，不写人物智能体已上线。

Must not include:

- 复杂 landing page。
- 付费深报告暗示。
- 人物本人授权或背书暗示。

### 6.2 Quiz

Must include:

- 8 道题顺序答题。
- 当前进度。
- 单选选项。
- 上一题/下一题或完成按钮。
- 未答题时的阻止提交提示。
- 答案状态保存在本地页面状态。

Data source:

- `seriesPack.questions`

### 6.3 Report

Must include modules from `ReportPayload`:

- `heroResult`
- `personCard`
- `whyMatched`
- `dimensionShape`
- `signatureScene`
- `learnableMove`
- `nearbyResults`
- `actions`
- `safety.disclaimer`

Must handle:

- 常规高置信结果。
- 低置信/边界结果。
- tie-breaker-needed 结果。
- hidden result 字段存在但当前 POC 未启用 hidden people。

### 6.4 Share Preview

Must include:

- 分享标题。
- 分享描述。
- resultName/displayName/tagline。
- image brief 可预览字段。

首轮可以用 CSS card 预览，不要求真实图片文件。

### 6.5 Recommendation Entry

Fields:

- `seriesName`，必填，最多 40 字。
- `peopleOrCircle`，必填，最多 80 字。
- `reason`，必填，最多 160 字。
- `vibe`，可选，最多 80 字。
- `contact`，可选，最多 80 字。

Status:

- submit success: `RECEIVED`
- local duplicate warning: optional

Safety:

- 默认匿名。
- 不允许超长文本。
- 不公开自动生成系列。

## 7. Event Spec

Demo 至少记录：

| Event | Trigger |
|---|---|
| `nbti_quiz_started` | 点击开始测试 |
| `nbti_answer_selected` | 每次选择选项 |
| `nbti_quiz_completed` | 完成 8 题并生成评分 |
| `nbti_report_viewed` | 报告 payload 渲染完成 |
| `nbti_share_clicked` | 点击分享/分享预览 |
| `nbti_visiontree_clicked` | 点击官网链接 |
| `nbti_recommendation_submitted` | 提交推荐系列 |

Required fields:

- `eventName`
- `timestamp`
- `seriesId`
- `seriesVersion`
- `seriesContentHash`
- `sessionId`

Forbidden fields:

- 真实姓名
- 手机号
- 邮箱，除非用户主动填写推荐入口 contact
- IP 精细定位
- 心理诊断标签

## 8. Release Gate

真实 demo release gate 文件建议：

```text
nbti/00-governance/status/real-demo-release-gate-2026-05-21.md
```

Gate items:

- 内容包读取路径正确。
- 8 题可完成。
- replay 结果稳定。
- 报告无 unknown explanation key。
- 安全免责声明可见。
- 推荐入口字段限长。
- 官网跳转可点击。
- 埋点事件可查看。
- 桌面和移动端截图无明显遮挡。
- QA/Safety 对 Marx/Nietzsche 高风险表达给出结论。

## 9. Expected Deliverables

下一阶段应产出：

```text
nbti/10-workspaces/frontend/demo-app/
nbti/10-workspaces/frontend/demo-app/src/
nbti/10-workspaces/frontend/demo-app/test/
nbti/10-workspaces/backend-data/demo-event-store.schema.md
nbti/10-workspaces/qa-safety/real-demo-qa-checklist.md
nbti/00-governance/status/real-demo-release-gate-2026-05-21.md
```

如项目已有前端框架，可复用现有框架；若没有，优先使用最小 Vite/React 或同等轻量方案，不引入重型后端。

## 10. Current Inputs

- SeriesPack: `nbti/30-series-packs/thinkers-poc/series-pack.json`
- Manifest: `nbti/30-series-packs/thinkers-poc/manifest.json`
- Scoring: `nbti/10-workspaces/scoring-system/src/scoring.js`
- Report: `nbti/10-workspaces/report-system/src/report.js`
- Image briefs: `seriesPack.imageAssetBriefs`
- Validation baseline: `nbti/30-series-packs/thinkers-poc/validation-report.md`

## 11. Known Warnings To Carry Forward

来自当前 `SeriesPack`：

- `series pack is DRAFT and cannot be published without QA/Safety review`
- `reportCopyMap contains hiddenRuleFragments but hiddenPeople/hiddenTriggerRules are not enabled in this POC pack`
- `imageAssetBriefs are DRAFT; visual assets are not publish-ready`
- `one or more sourceRefs are DRAFT`

真实 demo 可以带着这些 warning 跑通，但 release gate 必须明确标注它们不是生产发布阻塞，而是 demo 阶段限制。
