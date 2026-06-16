# Project Status

更新时间：2026-05-21

## 当前阶段

`DRAFT`

## 当前目标

完成下一阶段总体规划，目标是跑通本地真实 demo：用户可从入口开始测试，完成 8 题，生成评分与报告，并触发分享、官网承接、推荐入口和本地事件记录。

## 已完成

- SBTI 参考仓已克隆到 `../SBTI/`。
- 核心构思文档已建立：`../nbti-core-concept.md`。
- 整体系统架构草案已建立：`../nbti-system-architecture.md`。
- 首版方向已确认：思想家系列、12+6、免费报告、官网承接、推荐系列入口。
- 本治理工作区已初始化。
- `research-pipeline` 工作区已新增，用于承接 Nuwa 式自动调研、材料收集和人物研究档案生成。
- `person-research-dossier.schema.md` 已建立为研究流水线与下游工作区的共享契约草案。
- 已完成苏格拉底、老子、柏拉图、马克思、尼采 5 人 demo `research-pipeline` 试运行，产出 `40-references/thinkers/<person-id>/` 下的研究档案、来源索引、JSON 结构化档案和质量检查。
- `PersonResearchDossier` 已将 `realCaseSeeds` 泛化为 `caseSeeds`，并新增 `caseType` 与 `historicityRisk`，用于区分可验证历史事件、传统传记、文本案例、文本隐喻、公共决策和后世传说。
- 人物卡系统已完成结构设计与苏格拉底、老子、柏拉图、马克思、尼采 5 人 demo 试运行，产出 `PersonCardDraft` Markdown/JSON 草稿。
- 人物卡批量生成规则已建立，后续 18 人物卡可按最小验收、案例选择和 rubric 规则批量推进。
- `quiz-design` 已完成 5 人 POC 题目设计系统、题目写作脚手架、维度候选、题库草案、隐藏触发草案、回放矩阵，并补齐 `machine-readable/thinkers-poc-weighted-pack.json`。
- `scoring-system` 已完成评分系统 POC：`scoreAnswers(seriesPack, answers, options)`、5 人 replay fixture、低置信/tie-breaker、隐藏规则机制与测试。
- `report-system` 已完成报告系统 POC：`generateReportPayload(input)`、报告素材 fixture、常规/低置信/tie-breaker/隐藏结果处理，以及与 scoring-system 的集成测试。
- `image-asset-system` 已新增，承接报告页人物视觉、思维场景卡、分享卡、OG 图等图片素材 brief/prompt 生成与审核规则。
- 2026-05-19 验证通过：`scoring-system npm.cmd test` 为 `12 pass / 0 fail`；`report-system npm.cmd test` 为 `8 pass / 0 fail`。
- 已新增 `ADR-007`：在执行权威 `SeriesPack` 改造前，先建立并回填 `ThinkingProfile` 中间契约。
- 已新增 `ThinkingProfile` 契约，并完成苏格拉底、老子、柏拉图、马克思、尼采 5 人 POC 可测思维画像。
- 已新增 `SeriesPack` 契约，并生成 `30-series-packs/thinkers-poc/series-pack.json` 统一内容包草案。
- 已新增 `thinkers-poc` series pack builder、manifest、build report 和 validation report；当前验证结果为 `WARN / 0 blocker`。
- 已新增 scoring/report 对统一 `series-pack.json` 的消费测试；2026-05-20 验证通过：`scoring-system` 为 `14 pass / 0 fail`，`report-system` 为 `9 pass / 0 fail`。
- 已固化真实 demo 规范：`10-workspaces/orchestrator/real-demo-spec.md`。
- 已新增下一阶段实施计划：`docs/plans/2026-05-21-real-demo.md`。
- 已定义本地事件与推荐提交 schema：`10-workspaces/backend-data/demo-event-store.schema.md`。
- 已建立真实 demo QA checklist 与 release gate 草案：`10-workspaces/qa-safety/real-demo-qa-checklist.md`、`00-governance/status/real-demo-release-gate-2026-05-21.md`。
- 已新增真实 demo 非卡片站点资产 brief，并将当前生成图片暂存到 `10-workspaces/frontend/assets/`。

## 当前阻塞

- 12+6 思想家具体名单未定。
- 5 人 POC 尚未扩展为正式 12+6 人物池。
- 研究档案 claim 结构仍偏分散，后续可补 `stemDraft` 与 `publicMisread`。
- 人物卡系统仍需后续补充分享版/报告版双文案。
- `thinkers-poc` 仍为 `DRAFT/WARN`，尚未通过 QA/Safety 发布门禁。
- `reportCopyMap` 仍来自 report-system fixture，后续应迁为正式上游文件。
- `imageAssetBriefs` 仍为 DRAFT，真实 demo 可预览，但不是可发布视觉素材。
- `frontend/demo-app/` 尚未落地到当前工作树，真实 demo 仍处于规格与实施计划阶段。
- 本地事件与推荐提交已定义 schema，但 runtime store 尚未实现。
- QA/Safety release gate 当前为草案，需在 demo app 实现后重新执行。

## 下一步

1. 按 `docs/plans/2026-05-21-real-demo.md` 落地 `frontend/demo-app/`。
2. 接入本地事件与推荐 store，并对照 `demo-event-store.schema.md` 做测试。
3. 将 `reportCopyMap` 从 fixture-origin 材料迁为正式上游内容源。
4. 对 `imageAssetBriefs` 与 `frontend/assets/` 做正式审核，决定哪些素材可以进入 READY。
5. demo app 实现后重新执行 QA checklist 与 release gate。
