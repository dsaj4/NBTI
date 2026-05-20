# ADR-006: Use Versioned Series Pack As Runtime Authority

## Status

ACCEPTED

## Context

NBti 当前 POC 已打通：

```text
research-pipeline -> thinker-content -> quiz-design -> scoring-system -> report-system -> image-asset-system
```

但各系统之间仍存在数据衔接不够流畅的问题：

- `quiz-design` 与 `scoring-system` 都持有机器可读题库/权重材料。
- `report-system` 仍维护独立 report fixture 和人物卡输入。
- `image-asset-system` 已有 brief 契约，但尚未进入统一内容包。
- frontend、backend-data、qa-safety 还无法围绕同一个版本做消费、存储和审核。

如果继续让运行时系统分别读取各 workspace 产物，会导致版本漂移、字段含义漂移、回放不稳定和发布门禁不可整体判断。

## Decision

NBti 运行链路采用 versioned `SeriesPack` 作为唯一权威内容制品。

具体决定：

- `30-series-packs/{seriesId}/series-pack.json` 是运行时唯一权威入口。
- 各 workspace 产物只作为 `SeriesPack` 的上游来源，不直接被用户侧 runtime 消费。
- `scoring-system` 只消费 `SeriesPack + answers`，输出 `ScoreResult`。
- `report-system` 只消费 `SeriesPack + ScoreResult`，输出 `ReportPayload`。
- `image-asset-system` 只消费 `SeriesPack` 或 `ReportPayload` 中的视觉 brief，不改变评分或报告含义。
- 所有答题、评分、报告、分享、埋点记录都必须携带 `seriesId`、`seriesVersion`，后续补充 `contentHash`。
- `SeriesPack` 从 `DRAFT` 到 `READY/LIVE` 必须经过 schema、identity、traceability、replay、report、asset、safety 门禁。

## Consequences

### Positive

- 下游系统有单一数据入口，减少重复 fixture 和手工交接。
- 同一版本内容包可稳定回放，便于测试和线上问题追踪。
- QA/Safety 可以审核完整系列，而不是散落文件。
- 后续扩展 12+6 或多系列时，运行引擎无需大改。
- frontend/backend-data 可以围绕 `seriesId/version` 建立稳定接口和埋点。

### Negative

- 首轮需要额外做内容包编译与校验工作。
- 上游 workspace 产物必须更严格遵守 ID、状态和 traceability 规则。
- POC 阶段已经存在的 scoring/report fixture 需要迁移或降级为 legacy reference。

### Neutral

- 初期可以手工组装 `thinkers-poc` 包，待字段稳定后再实现自动 builder。
- 图片最终文件可以暂不进入 `SeriesPack`，先只进入 `ImageAssetBrief`。
- 正式多系列能力暂不平台化，只预留目录和契约边界。

## Alternatives Considered

### Keep workspace-to-workspace handoff

继续让各系统通过 handoff 文档和 fixture 交接。

Rejected because it keeps POC fast but does not solve authority drift, replay stability, or release gating.

### Build a CMS first

直接建设复杂后台内容管理系统。

Rejected because first release only needs one controlled series pack. CMS would add operational complexity before content and runtime contracts are stable.

### Let backend assemble at request time

后端在用户请求时动态读取各 workspace 或数据库表并拼装内容。

Rejected because it makes replay and QA harder. Content composition should happen before release, not during user runtime.

## References

- `nbti/20-contracts/series-pack.schema.md`
- `nbti/10-workspaces/orchestrator/series-pack-authority-design.md`
- `nbti/00-governance/status/system-check-2026-05-19.md`
