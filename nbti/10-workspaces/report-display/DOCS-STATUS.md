# Report Display Docs Status

更新时间：2026-06-28

## Current Primary Document

```text
PROJECT-BRIEF.md
```

这是当前主口径。生成报告页概念图、整理设计方向、进入开发前都应先读它。

## Workspace Index

```text
README.md
```

只作为目录入口和导航，不承载细节规范。

## Detailed References

这些文档保留为细节参考。需要开发、验收、检查边界时再读；做视觉创作时不要把它们全部当硬约束。

```text
10-specs/report-page-design-spec.md
10-specs/report-page-copy-spec.md
10-specs/report-page-asset-spec.md
10-specs/report-page-agent-workflow-spec.md
```

## Current Case Materials

这些文档记录 DLAH 当前静态案例和历史生成 prompt。

```text
00-current-case/dlah-cyber-judge/README.md
00-current-case/dlah-cyber-judge/case-notes.md
00-current-case/dlah-cyber-judge/ui-image-style-exploration-prompts.md
00-current-case/dlah-cyber-judge/non-cyber-ui-generation-brief.md
```

其中 `ui-image-style-exploration-prompts.md` 和 `non-cyber-ui-generation-brief.md` 不再作为最终设计主口径；它们是历史 prompt 和可追溯素材。

## Selected Design Workspaces

```text
60-design-workspaces/
```

当前保留两个方向：

- A / Minimal Editorial Theater
- C / Paper Puppet Stage

每个子目录的 `work-brief.md` 和 `draw-ui-prompt.md` 可用于继续生成细致设计稿图片。

高保真设计稿已生成后，每个子目录的 `image-to-code-prompt.md` 用于启动“设计稿还原为网页”的新 session。

Payload 规则：一个 session 最多读取同一张高保真设计稿 3 次。不要反复把整张图片读入对话；必要时使用局部裁剪、浏览器截图或文字化差异清单。

## Asset And Copy Records

这些文档用于资产、文案和版本追溯。

```text
20-assets/image-assets/dlah-cyber-judge/manifest.json
30-copy/dlah-cyber-judge/copy-manifest.json
40-versions/display-system-version.md
40-versions/case-version-registry.json
```

## Other Case Drafts

这些是其它报告页案例材料，不参与当前 DLAH 视觉口径。

```text
20-assets/image-assets/juan-wang/
30-copy/juan-wang/
```

## Legacy / Heavy Process Reference

```text
50-production-flow/report-page-production-flow.md
```

保留为流程参考。当前阶段以 `PROJECT-BRIEF.md` 为准，避免过早套入重流程。
