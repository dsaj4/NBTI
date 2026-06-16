# Report Display Workspace

更新时间：2026-06-16  
状态：ACTIVE SPEC BASELINE

## Mission

统一管理 NBti 报告展示页的规范、案例、文案、图片资产、版本和批量生产流程。

本工作区的核心目标是让后续报告页可以批量生产：文案可约束，图片可追溯，页面可复刻，agent 行动可验收。

## Canonical Case

- `00-current-case/dlah-cyber-judge/`：当前 canonical case，保留为 `Legacy Static Case`。

它可以作为页面复刻样例，但它的 DLAH 专属隐喻不自动成为通用规则。通用规则以 `10-specs/` 为准。

## Active Specs

- `10-specs/report-page-design-spec.md`：页面结构、模块、数据边界、视觉系统、布局、动效和响应式。
- `10-specs/report-page-copy-spec.md`：模块级文案模板、语气、长度、禁写规则和 LLM 创作约束。
- `10-specs/report-page-asset-spec.md`：图片生成流程、prompt 管理、图片工具/skill 使用和多版图片管理。
- `10-specs/report-page-agent-workflow-spec.md`：agent 行动、人工协作、版本、验收、展示切换和清理规则。

## Production Flow

新报告页按以下顺序推进：

```text
Copy Brief
Copy Draft
Asset Brief
Asset Generation / Selection
Page Assembly
Variant Registration
QA / Screenshot Review
Release Notes
```

正式流程文件：

- `50-production-flow/report-page-production-flow.md`

## Registry Locations

- `20-assets/image-assets/<case-id>/manifest.json`：图片资产、prompt、多版图片和选择记录。
- `30-copy/<case-id>/copy-manifest.json`：页面文案 surface、variant、状态和抽取记录。
- `40-versions/display-system-version.md`：报告展示系统版本。
- `40-versions/case-version-registry.json`：案例版本和 variant 注册。

## Archive Policy

旧 reset 归档已清理。后续不得引用已删除归档作为规范来源，也不得重新创建临时归档目录。

所有可用原则必须进入 `10-specs/`、manifest 或版本注册表。
