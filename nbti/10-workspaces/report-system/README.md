# Report System Workspace

## Agent

Report Agent

## Mission

设计报告结构、人物/思维场景卡片、文字分析、分享文案和官网承接文案。

## Inputs

- `ScoreResult` 契约。
- 人物卡草稿。
- 思维场景卡草稿。
- 产品语气要求。

## Exploration Outputs

- 报告语气候选。
- 卡片结构候选。
- 分享标题候选。
- 隐藏思想家结果呈现方案。

## Landing Outputs

- 报告模板。
- 结果页文案。
- OG/分享文案。
- 官网承接文案。

## Boundaries

- 不实时自由生成用户报告作为首版默认方案。
- 不把官网链接包装成人物智能体已上线。
- 不写心理诊断式语言。

## Current Implementation

状态：`DRAFT POC`

已落地一个结构化报告生成模块：

- `src/report.js`：导出 `generateReportPayload(input)`，将 `ScoreResult`、人物卡、报告解释素材组合成 `ReportPayload`。
- `fixtures/thinkers-poc-report.js`：思想家 5 人 POC 报告素材、解释片段、维度文案和隐藏规则文案。
- `test/report.test.js`：覆盖常规结果、低置信结果、tie-breaker、隐藏结果、fallback 和错误路径。
- `test/scoring-integration.test.js`：直接消费 `scoring-system` 的 replay 结果生成报告。
- `report-system-design-v0.md`：系统设计方案。

运行验证：

```powershell
npm.cmd test
```

最小调用形态：

```js
import { generateReportPayload } from "./src/report.js";
import {
  THINKERS_POC_PERSON_CARDS,
  THINKERS_POC_REPORT_COPY,
  THINKERS_POC_SERIES,
} from "./fixtures/thinkers-poc-report.js";

const report = generateReportPayload({
  scoreResult,
  series: THINKERS_POC_SERIES,
  personCards: THINKERS_POC_PERSON_CARDS,
  reportCopyMap: THINKERS_POC_REPORT_COPY,
});
```
