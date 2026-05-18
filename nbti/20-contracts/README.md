# Contracts Workspace

更新时间：2026-05-17

本目录用于维护跨工作区共享契约。契约是 NBti 多 agent 协作的硬边界，任何工作区都不能私自改变字段含义。

## 初始契约清单

待细化：
- `person-research-dossier.schema.md`：人物研究档案契约。
- `series-pack.schema.md`：系列内容包契约。
- `score-result.schema.md`：评分输出契约。
- `report-payload.schema.md`：报告输入/输出契约。
- `series-recommendation.schema.md`：推荐系列契约。
- `analytics-events.schema.md`：埋点事件契约。

## 变更规则

1. 提出变更原因。
2. 说明影响工作区。
3. 更新契约草案。
4. 由总控 agent 审核。
5. 记录到 `00-governance/status/decision-log.md` 或 ADR。
