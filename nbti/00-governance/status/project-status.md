# Project Status

更新时间：2026-05-19

## 当前阶段

`DRAFT`

## 当前目标

检查第一轮开发成果，更新多 agent 工作区状态，并确认“人物内容 -> 题目 -> 评分 -> 报告”POC 链路。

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

## 当前阻塞

- 12+6 思想家具体名单未定。
- 5 人 POC 尚未扩展为正式 12+6 人物池。
- 研究档案 claim 结构仍偏分散，后续可补 `stemDraft` 与 `publicMisread`。
- 人物卡系统仍需后续补充分享版/报告版双文案。
- `quiz-design` 的机器可读 POC 权重需要 `scoring-system` 正式对齐或合并为统一系列包契约。
- `report-system` 需要 `frontend` 确认页面契约与分享卡尺寸。
- `image-asset-system` 需要 `frontend` 确认实际素材尺寸与是否接入真实出图流程。
- 系列内容包 schema 仍需细化为可执行契约。
- `ThinkingProfile` 契约尚未落地，5 人 POC 尚未回填可测思维画像。

## 下一步

1. 定义 `ThinkingProfile` 契约草案，并为 5 人 POC 回填可测思维画像。
2. 用 `ThinkingProfile` 校验现有题库、评分 fixture、报告 fixture 和图片 brief。
3. 修正不一致项后，再把 5 人 POC 的研究档案、人物卡、题库权重、评分 fixture、报告 fixture 收敛为统一系列包草案。
4. 由 `frontend` 接收 `ReportPayload` 和 `ImageAssetBrief`，确认页面契约、分享卡尺寸和素材需求。
5. 由 `backend-data` 定义答题会话、评分结果、报告 payload、推荐系列和埋点事件的数据接口。
6. 由 `qa-safety` 对 5 人 POC 内容、题目、报告和图片素材 prompt 做第一轮风险审核。
