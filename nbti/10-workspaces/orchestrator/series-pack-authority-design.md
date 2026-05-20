# Series Pack Authority Design

更新时间：2026-05-19  
负责人：Orchestrator Agent  
状态：DRAFT DESIGN

## 1. 目标

把当前 POC 链路从“多个 workspace 依次交接”改造成“统一权威内容包驱动”的稳定链路。

目标不是做一个复杂 CMS，而是建立一个轻量、可版本化、可校验、可回放的 `SeriesPack` 主干，让评分、报告、图片、前端、后端都围绕同一份内容事实工作。

## 2. 当前问题

当前 POC 已经跑通：

```text
research-pipeline -> thinker-content -> quiz-design -> scoring-system -> report-system -> image-asset-system
```

但仍存在三类断点：

1. 数据权威分散  
   `quiz-design` 有机器可读权重，`scoring-system` 也有 POC fixture；`report-system` 有人物卡和 report copy fixture；图片 brief 又在独立 workspace。

2. 下游消费不稳定  
   scoring、report、image、frontend 如果各自读不同来源，很容易出现人物 ID、解释 key、版本号、风险说明不一致。

3. 发布不可整体判断  
   目前可以说某个模块测试通过，但还不能一键回答“这个系列包是否可以 READY/LIVE”。

## 3. 核心原则

- `SeriesPack` 是运行时唯一权威制品。
- workspace 产物是上游来源，不是运行时入口。
- `seriesId + version + answers` 必须可回放。
- 所有用户可见内容必须可追溯到研究 claim、人物卡、报告片段或安全规则。
- POC 可以保留草稿速度，但 `READY/LIVE` 必须通过门禁。

## 4. 目标数据流

```mermaid
flowchart TD
  RP["research-pipeline\nResearch Dossier / Claims"] --> B["series-pack-builder"]
  TC["thinker-content\nPersonCardDraft"] --> B
  TP["thinker-content\nThinkingProfile"] --> B
  QD["quiz-design\nDimensions / Questions / Weights / Replay"] --> B
  RS["report-system\nReportCopyMap"] --> B
  IA["image-asset-system\nImageAssetBrief"] --> B
  QA["qa-safety\nSafetyPolicy / Review Notes"] --> B

  B --> V["validation gates\nschema / ids / trace / replay / report / asset"]
  V --> P["30-series-packs/{seriesId}/series-pack.json"]

  P --> S["scoring-system"]
  S --> SR["ScoreResult"]
  P --> R["report-system"]
  SR --> R
  R --> RPAY["ReportPayload"]
  P --> IMG["image-asset-system"]
  RPAY --> FE["frontend"]
  SR --> BE["backend-data / analytics"]
```

## 5. 目标目录结构

```text
nbti/
  20-contracts/
    series-pack.schema.md
    score-result.schema.md
    report-payload.schema.md
    image-asset.schema.md

  30-series-packs/
    thinkers-poc/
      series-pack.json
      manifest.json
      build-report.md
      validation-report.md
```

首轮只需要落地 `thinkers-poc`，不急着平台化多系列。

## 6. Series Pack Builder 职责

`series-pack-builder` 是编译器，不是创作系统。它只做收敛、校验和打包。

### 输入

| 来源 | 当前候选文件 | 进入内容包的部分 |
|---|---|---|
| research-pipeline | `40-references/thinkers/*/research-dossier.json` | `sourceRefs`、trace index |
| thinker-content | `person-card-system/drafts/*/person-card-draft.json` | `personCards` |
| thinker-content | `thinking-profiles/*.json` | `thinkingProfiles` |
| quiz-design | `machine-readable/thinkers-poc-weighted-pack.json` | `dimensions`、`people`、`questions`、`replayPersonas` |
| scoring-system | `src/scoring.js` 默认配置 | `scoring` |
| report-system | `fixtures/thinkers-poc-report.js` | `reportCopyMap`，后续迁出 fixture |
| image-asset-system | examples/schema/templates | `imageAssetBriefs` |
| qa-safety | 审核结果 | `safety`、blockers、warnings |

### 输出

```text
30-series-packs/thinkers-poc/series-pack.json
30-series-packs/thinkers-poc/manifest.json
30-series-packs/thinkers-poc/build-report.md
30-series-packs/thinkers-poc/validation-report.md
```

## 7. Builder Pipeline

### Step 1: Collect

收集各 workspace 的上游产物，生成 `sourceRefs`。

要求：

- 每个来源必须声明 path、role、status。
- 如果来源是 POC fixture，必须标记为临时来源。
- 上游文件缺失时，builder 继续生成 DRAFT 包，但写入 blocker。

### Step 2: Normalize

统一 ID、状态和字段命名。

重点规则：

- `personId` 使用英文稳定 ID，例如 `socrates`、`laozi`。
- `dimensionId` 使用 `D1_...` 形式。
- 所有对象的 `seriesId` 必须等于顶层 `id`。
- `status` 统一使用 `DRAFT/REVIEW/READY/LIVE`。

### Step 3: Compose

把上游材料组合成完整 `SeriesPack`。

组合策略：

- 题目、权重、replay 以 `quiz-design` 的机器可读包为主。
- 人物可测画像以 `thinker-content/thinking-profiles` 为主，并作为题目、评分、报告和视觉的共同校准源。
- 评分参数以 `scoring-system` 当前默认配置为主，进入 `scoring` 字段。
- 人物卡以 `thinker-content` JSON 为主。
- 报告解释片段从 `report-system` fixture 迁入 `reportCopyMap`。
- 图片系统先只进入 brief，不进入最终图片文件。

### Step 4: Validate

执行门禁：

```text
schema gate
identity gate
traceability gate
scoring replay gate
report gate
asset gate
safety gate
```

验证失败仍可输出 `DRAFT` 包，但不得升级到 `READY`。

### Step 5: Freeze

生成不可含糊的版本信息：

```ts
{
  id: "thinkers-poc",
  version: "2026-05-19-series-pack-draft",
  build: {
    buildId: "...",
    builtAt: "...",
    builderVersion: "series-pack-builder-v0",
    contentHash: "..."
  }
}
```

`contentHash` 用于后续回放和数据追踪。

### Step 6: Publish

只有通过验证后才允许：

- `DRAFT -> REVIEW`
- `REVIEW -> READY`
- `READY -> LIVE`

发布不是复制文件，而是改变包状态并记录 release gate 结果。

## 8. 下游改造边界

### scoring-system

现状：

- 有独立 `fixtures/thinkers-poc.js`。

目标：

- 测试读取 `30-series-packs/thinkers-poc/series-pack.json`。
- fixture 只保留为 legacy reference 或删除。
- `scoreAnswers(seriesPack, answers)` 保持纯函数。

### report-system

现状：

- `generateReportPayload` 需要 `scoreResult`、`series`、`personCards`、`reportCopyMap` 分开传入。

目标：

```ts
generateReportPayload({
  seriesPack,
  scoreResult,
  options,
});
```

`series`、`personCards`、`reportCopyMap` 都从 `seriesPack` 内部读取。

### image-asset-system

目标：

- 从 `SeriesPack.imageAssetBriefs` 读取可生成素材。
- 根据 `ReportPayload.modules.actions.share` 校验分享卡文案。
- 不参与人物解释和评分逻辑。

### frontend

目标：

- 不直接消费 research、quiz、person-card 草稿。
- 测试页读取 `SeriesPack.questions`。
- 报告页读取 `ReportPayload`。
- 所有页面埋点都携带 `seriesId`、`seriesVersion`、`contentHash`。

### backend-data

目标：

- 存储用户答题记录、`ScoreResult`、`ReportPayload` 引用。
- 关键字段包括 `seriesId`、`seriesVersion`、`seriesContentHash`。
- 不存储敏感个人信息，默认匿名。

## 9. READY 判定标准

一个 `SeriesPack` 可以进入 `READY`，必须满足：

- schema gate 通过。
- 所有 ID 引用通过。
- 无 `poc.synthetic-weight`。
- 每个人物有人物卡。
- 每个 explanation key 有报告解释片段。
- replay persona 全部通过。
- 安全免责声明齐全。
- 分享卡或 OG brief 至少有可用方案。
- QA/Safety 无 blocking issue。

## 10. 首轮落地路径

### P0: 建立契约

- 新增 `20-contracts/series-pack.schema.md`。
- 新增 ADR：运行时以 versioned `SeriesPack` 为唯一权威制品。
- 明确 `thinkers-poc` 的目标目录。

### P1: 手工组装首个 DRAFT 包

- 先不写自动 builder。
- 前置条件：`ThinkingProfile` 5 人 POC 已回填，并完成第一轮静态校验。
- 手工把现有 POC 材料收敛成 `30-series-packs/thinkers-poc/series-pack.json`。
- 记录所有缺口到 `validation-report.md`。

### P2: 改造测试读取权威包

- `scoring-system` replay 测试改读 `series-pack.json`。
- `report-system` integration 测试改读 `series-pack.json`。
- 保留旧 fixture 一轮，用于 diff。

### P3: 补 builder 和 validator

- 把手工组装过程固化为脚本。
- 先做 ID/reference/replay/report 校验。
- 后续再加 contentHash 和完整 QA gate。

### P4: 升级到 12+6

- 在 `thinkers-poc` 稳定后再扩充正式人物池。
- 不在包契约不稳定时直接扩大内容量。

## 11. 风险与缓解

| 风险 | 表现 | 缓解 |
|---|---|---|
| 包过大 | 一个 JSON 难以维护 | POC 先内嵌；正式版可用 manifest 引用分文件 |
| 上游草稿状态不一致 | 某些人物卡 READY，题目仍 DRAFT | builder 输出 blocker，不允许 READY |
| fixture 继续分叉 | scoring/report 各自维护旧 fixture | 改测试入口，旧 fixture 只保留一轮 diff |
| traceability 不完整 | 报告解释无法追溯 | READY gate 禁止空 sourceClaimIds |
| 图片系统过早耦合 | 图片 prompt 影响报告含义 | image 只读 brief，不写回评分/报告 |
| 多系列过早平台化 | 为未来复杂度拖慢 POC | 只落地 thinkers-poc，目录结构预留扩展 |

## 12. 近期验收口径

完成第一阶段后，应能回答：

```text
给定 30-series-packs/thinkers-poc/series-pack.json
1. scoring-system 能直接跑 replay。
2. report-system 能直接生成 ReportPayload。
3. image-asset-system 能知道每个结果需要哪些图片 brief。
4. frontend/backend-data 能拿到稳定的 seriesId/version/contentHash。
5. qa-safety 能基于同一个包做发布审核。
```

这就是“权威内容包打通”的最小完成标准。
