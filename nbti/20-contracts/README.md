# Contracts Workspace

更新时间：2026-05-19

本目录用于维护跨工作区共享契约。契约是 NBti 多 agent 协作的硬边界，任何工作区都不能私自改变字段含义。

## 初始契约清单

待细化：
- `person-research-dossier.schema.md`：人物研究档案契约。
- `thinking-profile.schema.md`：可测思维画像契约；根据 ADR-007，应在权威 `SeriesPack` 改造前先落地。
- `series-pack.schema.md`：系列内容包契约。
- `score-result.schema.md`：评分输出契约。
- `report-payload.schema.md`：报告输入/输出契约。
- `image-asset.schema.md`：图片素材 brief 与输出契约，当前位于 `10-workspaces/image-asset-system/`，后续稳定后可提升到本目录。
- `quiz-contract.schema.md`：题目、选项、人物测验画像、隐藏规则、回放样例契约，当前位于 `10-workspaces/quiz-design/`，后续稳定后可提升到本目录。
- `series-recommendation.schema.md`：推荐系列契约。
- `analytics-events.schema.md`：埋点事件契约。

## 当前契约状态

| 契约 | 当前权威位置 | 状态 |
|---|---|---|
| `PersonResearchDossier` | `20-contracts/person-research-dossier.schema.md` | DRAFT |
| `ThinkingProfile` | `20-contracts/thinking-profile.schema.md` | DRAFT POC |
| Quiz contract | `10-workspaces/quiz-design/quiz-contract.schema.md` | DRAFT POC |
| Weighted quiz pack | `10-workspaces/quiz-design/machine-readable/thinkers-poc-weighted-pack.json` | DRAFT POC |
| `ScoreResult` | `10-workspaces/scoring-system/scoring-system-design-v0.md` / `src/scoring.js` | DRAFT POC |
| `ReportPayload` | `10-workspaces/report-system/report-system-design-v0.md` / `src/report.js` | DRAFT POC |
| `ImageAssetBrief` | `10-workspaces/image-asset-system/image-asset.schema.md` | DRAFT |

下一步需要用 5 人 POC `ThinkingProfile` 校验现有题库、评分 fixture、报告 fixture 和图片 brief；修正不一致项后，再把题库、评分、报告和素材契约收敛为统一 `thinkers-poc` series pack 草案。

## 变更规则

1. 提出变更原因。
2. 说明影响工作区。
3. 更新契约草案。
4. 由总控 agent 审核。
5. 记录到 `00-governance/status/decision-log.md` 或 ADR。
