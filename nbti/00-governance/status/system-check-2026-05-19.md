# System Check - 2026-05-19

## Scope

本次检查覆盖用户指定的第一轮开发工作区：

- `thinker-content`
- `quiz-design`
- `scoring-system`
- `report-system`

并同步检查新增工作区：

- `research-pipeline`
- `image-asset-system`

## Summary

第一轮开发已经从“治理骨架”推进到 5 人 POC 链路：

`research-pipeline -> thinker-content -> quiz-design -> scoring-system -> report-system`

当前链路已经具备：

- 5 人 demo 研究档案：苏格拉底、老子、柏拉图、马克思、尼采。
- 5 人 demo 人物卡草稿。
- 5 人 demo 机器可读题库与权重草案。
- 可运行评分系统 POC。
- 可运行报告系统 POC。
- 评分到报告的集成测试。
- 图片素材系统脚手架。

## Workspace Findings

### research-pipeline

状态：`DRAFT`

已完成：
- 建立人物研究流水线 README。
- 建立 `PersonResearchDossier` 契约。
- 完成 5 人 demo 研究档案和质量检查。

主要产物：
- `nbti/10-workspaces/research-pipeline/README.md`
- `nbti/20-contracts/person-research-dossier.schema.md`
- `nbti/40-references/thinkers/*`

待处理：
- 继续优化 claim 结构。
- 为下游补 `stemDraft` 和 `publicMisread` 类字段或等价结构。

### thinker-content

状态：`DRAFT`

已完成：
- 建立人物卡系统、文案脚手架和批量生成规则。
- 完成 5 人 demo `PersonCardDraft` Markdown/JSON 草稿。

主要产物：
- `nbti/10-workspaces/thinker-content/person-card-system/`
- `nbti/10-workspaces/thinker-content/card-copy-scaffold/`

待处理：
- 根据 `quiz-design` 对人物区分度的反馈调整人物标签。
- 补分享版/报告版双文案。
- 进入正式 12+6 批量生成。

### quiz-design

状态：`DRAFT`

已完成：
- 建立题目设计系统总览、维度候选、题目风格指南、题目写作脚手架。
- 建立 5 人 POC 题库、权重规则、隐藏触发草案、回放矩阵。
- 新增 `machine-readable/thinkers-poc-weighted-pack.json`，作为 quiz-design 侧权威机器可读 POC 题库与权重草案。

主要产物：
- `nbti/10-workspaces/quiz-design/quiz-design-system.md`
- `nbti/10-workspaces/quiz-design/machine-readable/thinkers-poc-weighted-pack.json`
- `nbti/10-workspaces/quiz-design/question-writing-scaffold/`

待处理：
- 与 `scoring-system` 对齐 POC fixture 差异。
- 等待正式 12+6 人物池后扩展题库。

### scoring-system

状态：`DRAFT POC`

已完成：
- 实现 `scoreAnswers(seriesPack, answers, options)`。
- 支持维度归一化、直接人物权重、维度相似度、常规匹配、低置信、tie-breaker、隐藏规则评估。
- 建立 5 人 replay fixture 与测试。

主要产物：
- `nbti/10-workspaces/scoring-system/src/scoring.js`
- `nbti/10-workspaces/scoring-system/fixtures/thinkers-poc.js`
- `nbti/10-workspaces/scoring-system/test/`
- `nbti/10-workspaces/scoring-system/handoff-after-poc.md`

验证：
- 2026-05-19 运行 `npm.cmd test`
- 结果：`12 pass / 0 fail`

待处理：
- 与 `quiz-design/machine-readable` 合并或对齐为统一系列包。
- 正式 12+6 人物池后重新校准阈值、权重和隐藏触发率。

### report-system

状态：`DRAFT POC`

已完成：
- 实现 `generateReportPayload(input)`。
- 支持常规结果、低置信结果、tie-breaker、隐藏结果、fallback 和安全提示。
- 建立报告素材 fixture 与 scoring 集成测试。

主要产物：
- `nbti/10-workspaces/report-system/src/report.js`
- `nbti/10-workspaces/report-system/fixtures/thinkers-poc-report.js`
- `nbti/10-workspaces/report-system/test/`
- `nbti/10-workspaces/report-system/report-system-design-v0.md`

验证：
- 2026-05-19 运行 `npm.cmd test`
- 结果：`8 pass / 0 fail`

待处理：
- 与 `frontend` 确认 `ReportPayload` 页面消费契约。
- 与 `image-asset-system` 对齐分享卡/OG 图字段。

### image-asset-system

状态：`DRAFT`

已完成：
- 新增图片素材系统脚手架。
- 建立 skill 入口、图片 brief schema、生成流程、风格指南、风险规则、rubric、prompt 模板和 POC 示例。

主要产物：
- `nbti/10-workspaces/image-asset-system/README.md`
- `nbti/10-workspaces/image-asset-system/SKILL.md`
- `nbti/10-workspaces/image-asset-system/image-asset.schema.md`
- `nbti/10-workspaces/image-asset-system/references/templates/`

待处理：
- 等待 `frontend` 确认尺寸和实际渲染需求。
- 等待 QA/Safety 审核 prompt 风险。

## Integration Status

| Link | Status | Notes |
|---|---|---|
| research-pipeline -> thinker-content | PASS AS DRAFT | 5 人研究档案已可生成 card draft |
| thinker-content -> quiz-design | PASS AS DRAFT | 题目设计已使用 5 人 demo 差异 |
| quiz-design -> scoring-system | PARTIAL | 两边都有机器可读权重，需要统一权威系列包 |
| scoring-system -> report-system | PASS | 集成测试通过 |
| report-system -> frontend | BLOCKED | 前端尚未确认页面契约 |
| report-system -> image-asset-system | PARTIAL | 图片系统已建 brief/prompt，待尺寸和字段对齐 |
| backend-data | NOT STARTED | API、存储、埋点仍待设计 |
| qa-safety | NOT STARTED | 需要对 POC 内容做第一轮审核 |

## Verification Commands

```powershell
cd E:\Project\vision-test\nbti\10-workspaces\scoring-system
npm.cmd test
```

结果：`12 pass / 0 fail`

```powershell
cd E:\Project\vision-test\nbti\10-workspaces\report-system
npm.cmd test
```

结果：`8 pass / 0 fail`

## Recommended Next Actions

1. 在权威 series pack 改造前，先按 ADR-007 定义 `ThinkingProfile` 契约草案。
2. 为 5 人 POC 回填 `ThinkingProfile`，并用它校验现有题库、评分 fixture、报告 fixture 和图片 brief。
3. 修正不一致项后，再将 5 人 POC 的内容包、题库、评分 fixture 和报告 fixture 收敛为统一 `thinkers-poc` series pack 草案。
4. `frontend` 根据 `ReportPayload` 和 `ImageAssetBrief` 做页面契约确认。
5. `backend-data` 根据评分/报告输出定义 API 与存储。
6. `qa-safety` 对 5 人 POC 做内容、题目、报告、图片 prompt 风险审核。
7. 继续推进正式 12+6 人物池。
