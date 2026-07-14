# Report Page Agent Workflow Spec

更新时间：2026-06-16  
状态：REFERENCE SPEC  
适用范围：agent 行动约束、人工/agent 协作、版本、验收、展示切换、清理规则

> 当前主口径见 `../PROJECT-BRIEF.md`。本文用于开发和验收阶段的流程参考；当前概念探索不需要套入完整生产流程。

## 1. Purpose

本规范定义 agent 和人工如何批量生产、修改和验收报告展示页。目标是防止页面、文案、图片、prompt 和版本再次自由生长。

## 2. Required Production Order

新报告页必须按以下顺序推进：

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

Allowed loops:

```text
Copy Draft <-> Asset Brief
Asset Selection <-> Page Assembly
QA Review -> any previous step
```

Do not assemble a page before copy and asset briefs exist.

## 3. Agent Rules

Before editing:

- read this workflow spec.
- read design, copy and asset specs relevant to the task.
- inspect current case and manifest.
- identify whether the task is copy, asset, design, or workflow.

During editing:

- keep changes scoped to the active case or spec.
- do not revive deleted archive docs.
- do not create new `v1/v2/final` version names.
- do not put temporary prompts in page directories.
- do not change report meaning in frontend code.

After editing:

- update manifest or registry if assets, variants or cases changed.
- run required checks.
- report residual risks.

## 4. Human / Agent Collaboration

Human decides:

- which old principles enter formal specs.
- which image is selected.
- whether a new variant is production-worthy.
- whether a case is canonical, draft or archived.

Agent can:

- draft copy under spec.
- create asset briefs and prompts.
- assemble pages from approved inputs.
- run checks.
- propose version updates.

Agent must ask when:

- a public figure depiction may imply endorsement.
- the requested page would break data boundary.
- deleting a non-archive artifact would remove the only known copy.
- a new visual metaphor changes the meaning of the result.

## 5. Version Policy

System version:

- recorded in `40-versions/display-system-version.md`.
- changes when specs or production capability changes.

Case version:

- recorded in `40-versions/case-version-registry.json`.
- changes when a case changes content, assets, layout or supported variants.

Variant:

- a named display/copy state inside a case.
- examples: `standard`, `meme`, `cameo-luoyonghao`, `cameo-socrates`.
- variants are not system versions.

Forbidden:

- scattered `copy-v1`, `copy-v2`, `v7`, `final-final` as primary versioning.
- unregistered variants.

## 6. Case Registry Rules

Every case entry must include:

- `caseId`
- `caseVersion`
- `status`
- `path`
- `canonical`
- `supportedVariants`
- `assetManifest`
- `copyManifest`
- `lastReviewedAt`
- `notes`

Allowed statuses:

```text
canonical
draft
review
archived
deprecated
```

## 7. Validation

Minimum checks after spec or manifest edits:

```text
node --check 00-current-case/dlah-cyber-judge/script.js
JSON parse for all manifest and registry files
rg "deleted archive" nbti/10-workspaces/report-display
npm.cmd test in report-system
```

If page implementation changes:

- update screenshot.
- check desktop and mobile.
- check no overlap.
- check variant switching.

## 8. Archive Policy

The reset archive was temporary. It must not exist after formal specs are created.

Rules:

- Do not recreate a temporary reset archive.
- Do not cite deleted archive files as authority.
- Useful principles must live in `10-specs/`.
- Historical remote backup can exist outside this workspace, but not as an active source.

## 9. Release Notes

Every production case change should add or update a release note in the relevant case or version file:

```text
date
case id
changed surfaces
variants affected
assets affected
checks run
known risks
```

## 10. Acceptance Criteria

A new report page is production-ready when:

- copy follows `report-page-copy-spec.md`.
- layout follows `report-page-design-spec.md`.
- assets follow `report-page-asset-spec.md`.
- case and variants are registered.
- selected images are registered.
- safety boundaries are visible.
- required checks pass.
