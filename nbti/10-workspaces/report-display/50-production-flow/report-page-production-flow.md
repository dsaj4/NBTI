# Report Page Production Flow

更新时间：2026-06-16  
状态：REFERENCE FLOW

> 当前主口径见 `../PROJECT-BRIEF.md`。本文保留为批量生产流程参考；当前 DLAH 设计方向整理不以本文为第一入口。

## 1. Purpose

本流程用于批量生产新的 NBti 报告展示页。它替代 reset 阶段执行记录，后续 agent 不应围绕旧归档或旧补丁工作。

## 2. Required Order

```text
1. Copy Brief
2. Copy Draft
3. Asset Brief
4. Asset Generation / Selection
5. Page Assembly
6. Variant Registration
7. QA / Screenshot Review
8. Release Notes
```

## 3. Step Detail

### 3.1 Copy Brief

Inputs:

- `ReportPayload`
- target case id
- target audience
- canonical case references if useful

Output:

- module list
- tone target
- variant plan
- safety boundaries

Spec:

- `10-specs/report-page-copy-spec.md`

### 3.2 Copy Draft

Output:

- top header copy
- share stage scene prompts
- actor responses
- type intro
- dimension copy
- commentary/sample copy
- share copy

Rule:

- Each module must follow module purpose, effect, tone, length, required content and banned content.

### 3.3 Asset Brief

Output:

- image brief per needed asset
- prompt and negative prompt
- usage surface
- safety constraints

Spec:

- `10-specs/report-page-asset-spec.md`

### 3.4 Asset Generation / Selection

Output:

- selected image files
- up to 3-5 candidates
- rejected batch notes in manifest

Rule:

- Use any approved tool, but always record prompt, generator, status and rationale.

### 3.5 Page Assembly

Output:

- runnable case or manifest-driven page

Spec:

- `10-specs/report-page-design-spec.md`

### 3.6 Variant Registration

Update:

- `30-copy/<case-id>/copy-manifest.json`
- `20-assets/image-assets/<case-id>/manifest.json`
- `40-versions/case-version-registry.json`

### 3.7 QA / Screenshot Review

Minimum checks:

- copy safety
- image safety
- desktop/mobile layout
- variant switching
- screenshot update when visual behavior changes

### 3.8 Release Notes

Record:

- date
- case id
- changed surfaces
- variants affected
- assets affected
- checks run
- known risks

## 4. Validation Commands

Minimum for current workspace:

```powershell
node --check nbti/10-workspaces/report-display/00-current-case/dlah-cyber-judge/script.js
npm.cmd test
```

Run `npm.cmd test` from:

```text
nbti/10-workspaces/report-system
```

Also parse JSON manifests and check no references to deleted archive paths remain.
