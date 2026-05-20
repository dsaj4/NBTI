# Thinking Profiles

更新时间：2026-05-19  
状态：DRAFT POC

本目录存放 5 人 POC 的 `ThinkingProfile` 草案。它们是人物内容升级为“可测思维画像”的中间制品，用于对齐题目、评分、报告和视觉素材。

## Inputs

- `../../../../40-references/thinkers/*/research-dossier.json`
- `../person-card-system/drafts/*/person-card-draft.json`
- `../../quiz-design/machine-readable/thinkers-poc-weighted-pack.json`
- `../../report-system/fixtures/thinkers-poc-report.js`
- `../../image-asset-system/examples.md`

## Profiles

| personId | 文件 | 状态 |
|---|---|---|
| `socrates` | `socrates.json` | DRAFT |
| `laozi` | `laozi.json` | DRAFT |
| `plato` | `plato.json` | DRAFT |
| `marx` | `marx.json` | DRAFT |
| `nietzsche` | `nietzsche.json` | DRAFT |

## Usage

- `quiz-design` 用 `quizSeeds`、`distinguishingMoves`、`antiPatterns` 检查题目区分度。
- `scoring-system` 用 `dimensionTargets` 和 `antiPatterns` 校验权重与 replay。
- `report-system` 用 `coreMoves` 和 `reportSeeds` 约束解释口径。
- `image-asset-system` 用 `visualSeeds` 生成图片 brief。
- `qa-safety` 用 `riskNotes` 和 `traceability` 做审核。

## Rules

- 本目录不是用户可见文案发布目录。
- 所有 profile 在 `READY` 前必须通过 `20-contracts/thinking-profile.schema.md` 中的 completeness、alignment、safety gate。
- 进入权威 `SeriesPack` 前，需要将这些文件编译为 `thinkingProfiles[]`。
