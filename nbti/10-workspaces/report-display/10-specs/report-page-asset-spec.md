# Report Page Asset Spec

更新时间：2026-06-16  
状态：REFERENCE SPEC  
适用范围：图片生成流程、prompt 管理、图片创作系统/skill 使用、多版图片管理

> 当前主口径见 `../PROJECT-BRIEF.md`。本文用于资产登记、筛选和风险复核；生成概念图时不要求一次性满足所有 manifest 字段。

## 1. Purpose

本规范让报告页图片资产可生成、可筛选、可复用、可追溯。目标不是保存所有图片，而是保存能支撑批量生产的资产决策。

## 2. Tool Policy

流程强制，工具不强制。

Allowed tools:

- `imagegen` skill
- `nbti/10-workspaces/image-asset-system/`
- 其它图片生成工具或人工绘制工具

任何工具生成的资产进入报告页前，都必须有：

- asset brief
- prompt / negative prompt
- generator/tool 名称
- version id
- usage surface
- selected/candidate/rejected 状态
- 人工选择记录
- 安全边界记录

## 3. Asset Directory

每个案例使用：

```text
20-assets/image-assets/<case-id>/
  manifest.json
  selected/
  candidates/
```

Rules:

- `selected/` 保存当前页面使用版本。
- `candidates/` 保存最多 3-5 个值得复看的候选。
- `rejected/` 默认不入仓库，只在 manifest 记录原因。
- 当前 legacy static case 可在运行目录保留图片副本，但 manifest 必须登记 canonical asset 状态。

## 3.1 Fixed Image Set For Report Cases

Every new report-page case should plan exactly three primary image assets, following the current `DLAH / 赛博判官` display-page structure:

```text
1. 单角色肖像
2. 名人 1 和角色的舞台场景
3. 名人 2 和角色的舞台场景
```

Rules:

- The single-character portrait is the default actor image for the report type.
- Each celebrity/public-figure stage image must include the selected public figure and the report-type character in the same staged scene.
- Cameo images are type samples or scene references only; they must not imply authorization, endorsement, direct participation, or factual evaluation by the public figure.
- Do not add extra primary assets such as OG images, separate anti-burnout scenes, icons, textures, or decorative illustrations unless the human explicitly approves a scope change.
- Extra generated images may be recorded only as candidates for one of the three fixed asset roles.
- Asset briefs and manifests must make these three roles explicit.

## 4. Required Manifest Fields

```json
{
  "caseId": "",
  "updatedAt": "",
  "assetPolicyVersion": "",
  "assets": [
    {
      "assetId": "",
      "status": "selected | candidate | rejected",
      "assetType": "result-share-card | person-card-portrait | report-scene-card | cameo-scene | og-image",
      "usageSurfaces": [],
      "file": "",
      "generator": {
        "tool": "",
        "skill": "",
        "model": "",
        "generatedAt": ""
      },
      "brief": {},
      "prompt": {
        "positive": "",
        "negative": []
      },
      "review": {
        "selectedBy": "",
        "selectedAt": "",
        "rationale": "",
        "rejectionReason": "",
        "scores": {}
      },
      "safety": {},
      "traceability": {}
    }
  ]
}
```

## 5. Brief Rules

Every image brief must include:

- result/type id
- display name
- result name
- thinking move
- usage surface
- size
- composition
- required text
- forbidden text
- style profile
- safety constraints

For cameo/sample images:

- write the public figure as a stylized sample or scene reference.
- avoid photorealistic modern portrait.
- never imply authorization, endorsement or direct participation.

## 6. Prompt Rules

Prompt must include:

1. task
2. composition
3. subject
4. scene behavior
5. style
6. color
7. text layout
8. safety constraints
9. negative constraints

Prompt must not include:

- requests to copy a real photo.
- brand logo or UI recreation.
- psychological diagnosis certificate language.
- realistic portrait of a living public figure without authorization.

## 7. Version Rules

Use semantic asset version ids:

```text
<case-id>-<asset-role>-<variant>-<YYYYMMDD>-<nn>
```

Examples:

```text
dlah-cyber-judge-main-character-standard-20260616-01
dlah-cyber-judge-cameo-luoyonghao-stage-20260616-01
```

Do not use:

```text
v1
v2
final
final-final
new-new
```

## 8. Selection Rules

An image can become `selected` only if:

- it fits the target layout without awkward cropping.
- main subject is visible at mobile size.
- text is readable or intentionally absent.
- it has no endorsement/diagnosis/copyright risk.
- it supports the report meaning, not just atmosphere.

Keep candidates only when they teach a useful direction. Do not keep every generated file.

## 9. Safety Rules

Hard bans:

- modern living public figure photorealistic portrait without authorization.
- celebrity endorsement implication.
- psychological diagnosis visuals.
- unauthorized brands, platform UI, copyrighted characters.
- humiliating or defamatory depiction.

Required language:

- “style reference”
- “type sample”
- “public scene abstraction”
- “non-photorealistic”
- “not an endorsement”

## 10. Canonical Case Notes

`DLAH / 赛博判官` currently has:

- main character image.
- Luo Yonghao cameo image.
- Socrates cameo image.
- v2 selected runtime images.
- v3 candidate images.

Future migration should place selected files under `20-assets/.../selected/` and update the static case references when the page becomes manifest-driven.
