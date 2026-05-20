# ThinkingProfile Rollout

更新时间：2026-05-19  
负责人：Orchestrator Agent  
状态：DRAFT

## 1. 目的

在执行 ADR-006 的权威 `SeriesPack` 改造前，先完成 ADR-007：把 5 人 POC 的人物内容升级为可测思维画像。

`ThinkingProfile` 的目标是让以下系统围绕同一个人物测量源工作：

- `quiz-design`：题目测什么、如何区分人物。
- `scoring-system`：权重和维度目标是否符合人物画像。
- `report-system`：报告解释是否回到核心思维动作。
- `image-asset-system`：视觉是否表现思维状态，而不是只做人物装饰。
- `qa-safety`：风险边界和来源是否可审核。

## 2. 新链路位置

```mermaid
flowchart TD
  R["Research Dossier"] --> TP["ThinkingProfile"]
  PC["PersonCardDraft"] --> TP

  TP --> Q["quiz-design\nquestions / weights / replay"]
  TP --> S["scoring-system\ncoreDimensions / antiPatterns"]
  TP --> REP["report-system\nexplanation fragments"]
  TP --> IMG["image-asset-system\nvisual briefs"]
  TP --> QA["qa-safety\nrisk review"]

  Q --> SP["SeriesPack"]
  S --> SP
  REP --> SP
  IMG --> SP
  TP --> SP
```

## 3. 新增产物

```text
20-contracts/thinking-profile.schema.md
10-workspaces/thinker-content/thinking-profiles/
  README.md
  socrates.json
  laozi.json
  plato.json
  marx.json
  nietzsche.json
```

## 4. Profile 到各系统的使用方式

### 4.1 quiz-design

题目不再只看“这个选项像谁”，还要回答：

- 这个选项命中了哪个 `coreMove` 或 `distinguishingMove`？
- 这个题目是否同时提供了其他人物的合理反向路径？
- 这个选项是否误触发了某个人物的 `antiPatterns`？
- 题目的 `targetDimensions` 是否覆盖 profile 的 `primaryDimensionIds`？

建议新增题目审查表：

```text
Question -> option -> explanationKey -> ThinkingProfile.coreMoves/distinguishingMoves
```

首轮重点检查：

- Socrates: `move.definition-check`、`move.principle-cost`
- Laozi: `move.reduce-intervention`、`move.empty-space`、`move.flexible-detour`
- Plato: `move.ideal-model`、`move.classify`
- Marx: `move.structure-backside`、`move.structure-pressure`、`move.structure-conflict`
- Nietzsche: `move.value-genealogy`、`move.self-overcome`

### 4.2 scoring-system

评分系统继续保持纯函数，但校准依据从散落权重升级为：

```text
PersonProfile.coreDimensions ~= ThinkingProfile.measurement.dimensionTargets
```

校验重点：

- 每个 `people[].coreDimensions` 必须与对应 `ThinkingProfile.dimensionTargets` 一致。
- 高权重 `personWeights` 应该能回到 `coreMoves` 或 `distinguishingMoves`。
- `antiPatterns` 应进入 replay 或 QA，而不是直接变成用户可见判断。
- 低置信结果要优先检查 `confusableWithPersonIds` 是否覆盖 top2。

### 4.3 report-system

报告解释不应从人物标签自由发挥，而应由：

```text
ScoreResult.explanationKeys
  -> ReportCopyMap.explanationFragments
  -> ThinkingProfile.reportSeeds
  -> ThinkingProfile.coreMoves
```

校验重点：

- `reportSeeds[].explanationKey` 必须覆盖报告可能出现的解释 key。
- `forbiddenLanguage` 应进入 QA 检查。
- 报告只说“更接近某种公开思维模型”，不说“你就是某人”。
- `riskNotes` 必须进入高风险人物的报告审核。

### 4.4 image-asset-system

图片 brief 应从 `visualSeeds` 派生：

```text
visualIntent + symbols + compositionHints + avoidVisuals
```

校验重点：

- 视觉表现思维动作，不表现人物真实内心。
- 默认避免现代写实肖像。
- 高风险人物不能生成政治宣传、危险叛逆、宗教化或授权背书视觉。
- 分享卡标题仍来自 `PersonCardDraft` 或 `ReportPayload`，不由图片系统重写。

### 4.5 qa-safety

QA/Safety 的审核对象从散落文案升级为完整 profile：

- `riskNotes`
- `traceability.sourceClaimIds`
- `reportSeeds.forbiddenLanguage`
- `visualSeeds.avoidVisuals`
- `antiPatterns` 是否存在人格诊断或贬低表达

## 5. POC Alignment Matrix

| personId | primary dimensions | expected explanation keys | main confusions to test |
|---|---|---|---|
| `socrates` | `D1`, `D5` | `definition-check`, `principle-cost` | plato, laozi, nietzsche |
| `laozi` | `D4`, `D5` low | `reduce-intervention`, `empty-space`, `flexible-detour` | socrates, marx, plato |
| `plato` | `D2` low, `D1` mid-high | `ideal-model`, `classify` | socrates, marx |
| `marx` | `D2`, `D4`, `D6` low | `structure-backside`, `structure-pressure`, `structure-conflict` | plato, nietzsche |
| `nietzsche` | `D3`, `D6` high | `value-genealogy`, `self-overcome` | socrates, marx, plato |

## 6. First Validation Checklist

### Contract

- [ ] `thinking-profile.schema.md` 被 `20-contracts/README.md` 标记为 DRAFT。
- [ ] 5 个 JSON 可以被解析。
- [ ] 每个 profile 有完整 `dimensionTargets`。
- [ ] 每个 profile 有 `sourceClaimIds` 和风险说明。

### Quiz

- [ ] 每个高权重选项能对应至少一个 profile move。
- [ ] 每个 profile 至少有 2 个题目场景能测出。
- [ ] 每个 `antiPattern` 至少能在题库或 replay 中找到反向样例。

### Scoring

- [ ] `coreDimensions` 与 `dimensionTargets` 一致。
- [ ] `expectedExplanationKeys` 均可由当前题库选项产生。
- [ ] `confusableWithPersonIds` 覆盖当前 mixed replay。

### Report

- [ ] 每个 `expectedExplanationKey` 有 report copy fragment。
- [ ] `forbiddenLanguage` 没有出现在报告 fixture。
- [ ] 高风险人物有明确 safety note。

### Image

- [ ] 每个人至少有一个 `visualSeed`。
- [ ] 视觉禁区能映射到 `ImageAssetBrief.safety` 或 `prompt.negative`。

## 7. Rollout Steps

### P0: Profile Contract

已新增 `20-contracts/thinking-profile.schema.md`。

### P1: 5 人回填

已新增 5 人 DRAFT profile。

### P2: 静态校验

下一步建议做一个轻量 validator：

```text
tools/validate-thinking-profiles.js
```

首轮只检查：

- JSON 可解析。
- required fields 存在。
- `dimensionTargets` 覆盖 quiz pack dimensions。
- `expectedExplanationKeys` 能在 quiz/report 中找到。
- `sourceClaimIds` 非空。

### P3: 对齐题库与评分

- 检查 `thinkers-poc-weighted-pack.json` 的每个高权重选项是否能映射到 profile。
- 检查 scoring fixture 与 quiz-design pack 是否仍有差异。

### P4: 对齐报告与图片

- 把 `reportCopyMap` 的 explanation fragments 与 `reportSeeds` 对齐。
- 基于 `visualSeeds` 生成每个人的 `ImageAssetBrief` 草案。

### P5: 再进入 SeriesPack

在 profile 校验通过后，执行 ADR-006：

```text
thinkingProfiles[] + quiz + scoring + report + image -> thinkers-poc SeriesPack
```

## 8. Current Open Issues

- 现有人物卡使用 `seriesId: thinkers-v0`，题库使用 `seriesId: thinkers-poc`；进入 `SeriesPack` 前需要统一。
- `report-system` fixture 中有隐藏人物 Heraclitus 片段，但当前 5 人 profile 不覆盖 hidden profile。
- `move.classify` 当前偏柏拉图/弱马克思，需决定是否保留为独立 explanation key。
- 图片系统还没有从 `visualSeeds` 生成正式 `ImageAssetBrief`。
