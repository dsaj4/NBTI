# Thinkers POC Series Pack Build Report

更新时间：2026-05-20  
状态：DRAFT  
构建器：series-pack-builder-v0

## Output

- `series-pack.json`
- `manifest.json`
- `build-report.md`
- `validation-report.md`

## Summary

| Item | Count |
|---|---:|
| Thinking profiles | 5 |
| Regular people | 5 |
| Hidden people | 0 |
| Dimensions | 6 |
| Questions | 8 |
| Replay personas | 7 |
| Person cards | 5 |
| Image asset briefs | 5 |
| Analytics events | 6 |

## Version

- seriesId: `thinkers-poc`
- version: `2026-05-20-series-pack-draft`
- contentHash: `f46da1f1965ee48760c6d34fce100c49bb1341a0caa8d446d201826040e36a55`
- validationStatus: `WARN`

## Source Strategy

- 题目、维度、权重、replay 来自 `quiz-design/machine-readable/thinkers-poc-weighted-pack.json`。
- 可测思维画像来自 `thinker-content/thinking-profiles/*.json`。
- 人物卡与 report copy 来自 `report-system/fixtures/thinkers-poc-report.js`，后续应迁出 fixture。
- 图片 brief 由 `ThinkingProfile.visualSeeds` 派生。
- 评分配置来自 `scoring-system/src/scoring.js` 当前默认值。

## Validation

- warnings: 4
- blockers: 0

该包是 DRAFT，目标是让 scoring、report、image、frontend/backend 后续围绕同一份制品对齐；不是发布包。
