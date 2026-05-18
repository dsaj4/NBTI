# Project Status

更新时间：2026-05-18

## 当前阶段

`DRAFT`

## 当前目标

建立 NBti 多 agent 协作工作区与初始化规范。

## 已完成

- SBTI 参考仓已克隆到 `../SBTI/`。
- 核心构思文档已建立：`../nbti-core-concept.md`。
- 整体系统架构草案已建立：`../nbti-system-architecture.md`。
- 首版方向已确认：思想家系列、12+6、免费报告、官网承接、推荐系列入口。
- 本治理工作区已初始化。
- `research-pipeline` 工作区已新增，用于承接 Nuwa 式自动调研、材料收集和人物研究档案生成。
- `person-research-dossier.schema.md` 已建立为研究流水线与下游工作区的共享契约草案。
- 已用苏格拉底完成第一次 `research-pipeline` 试运行，产出 `40-references/thinkers/socrates/` 下的研究档案、来源索引、JSON 结构化档案和质量检查。
- 已用老子完成第二次 `research-pipeline` 试运行，产出 `40-references/thinkers/laozi/` 下的研究档案、来源索引、JSON 结构化档案和质量检查。
- `PersonResearchDossier` 已将 `realCaseSeeds` 泛化为 `caseSeeds`，并新增 `caseType` 与 `historicityRisk`，用于区分可验证历史事件、传统传记、文本案例、文本隐喻、公共决策和后世传说。
- 人物卡系统已完成结构设计与苏格拉底、老子试运行，产出 `PersonCardDraft` Markdown/JSON 草稿。
- 人物卡批量生成规则已建立，后续 18 人物卡可按最小验收、案例选择和 rubric 规则批量推进。

## 当前阻塞

- 12+6 思想家具体名单未定。
- 研究档案 claim 结构仍偏分散。
- 人物卡系统仍需后续补充分享版/报告版双文案、`stemDraft` 和 `publicMisread`。
- 思维维度、题目风格、报告语气待进入问题设计系统。
- 系列内容包 schema 仍需细化为可执行契约。

## 下一步

1. 确定 12+6 思想家候选名单。
2. 启动问题设计工作区，处理维度、题目风格、案例题干和隐藏触发。
3. 基于题目设计反馈，回看人物卡标签和案例是否需要调整。
4. 基于苏格拉底和老子试跑结果，继续优化 `PersonResearchDossier` 的 claim 结构。
5. 初始化思想家系列内容包草稿。
6. 定义首版可开发的内容包契约。
