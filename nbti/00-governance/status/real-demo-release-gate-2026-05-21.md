# Real Demo Release Gate

日期：2026-05-21  
状态：DRAFT / PENDING IMPLEMENTATION

## Gate Summary

本文件是本地真实 demo 的 release gate 草案。当前仓库已具备统一 `SeriesPack`、评分系统、报告系统、事件 schema、真实 demo 规格与实施计划；`frontend/demo-app/` 尚未落地到当前工作树，因此本 gate 不能标记为通过。

这不是 public release。当前内容包和图片 brief 仍为 DRAFT/WARN，需要 demo app 实现、smoke test 和 QA/Safety 正式审核后才能进入公开发布判断。

## Checks

| Gate | Status | Evidence |
|---|---|---|
| 统一内容入口 | PENDING | `frontend/demo-app/src/runtime/loadSeriesPack.js` 应只读取 `30-series-packs/thinkers-poc/series-pack.json` |
| 评分入口 | PENDING | runtime 应调用 `scoreAnswers(seriesPack, answers, seriesPack.scoring)` |
| 报告入口 | PENDING | runtime 应调用 `generateReportPayload`，并只从 `SeriesPack` 读取 `personCards` 与 `reportCopyMap` |
| 8 题流程 | PENDING | 需要浏览器 smoke 完成 8 道题 |
| 报告模块 | PENDING | 测试应覆盖 `heroResult`, `personCard`, `whyMatched`, `dimensionShape`, `signatureScene`, `learnableMove`, `nearbyResults`, `actions` |
| 安全免责声明 | PENDING | 报告页必须渲染 `safety.disclaimer` |
| 分享预览 | PENDING | CSS share card 应渲染 result name, thinker name, tagline/tags, safety note |
| 官网链接 | PENDING | Link 应指向 `http://visiontreeai.com/` 并记录 `nbti_visiontree_clicked` |
| 推荐入口 | PENDING | 必填字段和长度限制必须生效；成功状态为 `RECEIVED` |
| 本地事件 | PENDING | Event log 应包含 start, answer, complete, report viewed, share, VisionTree, recommendation |
| 桌面可用性 | PENDING | 需要 1440x900 smoke |
| 移动可用性 | PENDING | 需要 390x844 smoke |

## Verification

```powershell
cd E:\Project\vision-test\nbti\10-workspaces\scoring-system
npm.cmd test

cd E:\Project\vision-test\nbti\10-workspaces\report-system
npm.cmd test

cd E:\Project\vision-test\nbti\10-workspaces\frontend\demo-app
npm.cmd test
npm.cmd run dev -- --port 5173 --strictPort
```

Current observed:

- scoring-system: `14 pass / 0 fail`
- report-system: `9 pass / 0 fail`
- frontend demo: not run; `frontend/demo-app/` is not present in current working tree.

## Warnings

- `thinkers-poc` SeriesPack is still `DRAFT`.
- SeriesPack validation status is `WARN / 0 blockers`.
- `imageAssetBriefs` are `DRAFT`; frontend only renders CSS preview cards.
- `reportCopyMap` should later be moved from fixture-origin material into a formal upstream content source.
- This gate is a pending checklist, not a readiness confirmation.
