# Quiz Design System

更新时间：2026-05-18  
状态：DRAFT

## Purpose

题目设计系统负责把思想家研究档案和人物卡草稿转成可答、可评分、可回放、可审核的题目包。它不凭空写心理测试题，而是消费 `PersonResearchDossier` 中的思维动作、区分点、案例种子和风险备注，再结合 `PersonCardDraft` 的人物标签与用户命中感，产出题库、选项权重、隐藏触发规则和样例答案矩阵。

## Current Inputs

当前 demo set 包含 5 位思想家：

| personId | 结果名 | 核心识别 |
|---|---|---|
| `socrates` | 概念验票员 | 定义追问、反诘、自知无知、原则行动 |
| `laozi` | 低耗系统管理员 | 无为、留白、柔性绕行、顺势 |
| `plato` | 洞外建模师 | 理念、模型建构、洞穴转身、秩序感 |
| `marx` | 墙后施工图读者 | 结构分析、异化、生产关系、表象背面 |
| `nietzsche` | 人生规则卸载器 | 价值重估、自我超越、道德谱系、生命强度 |

输入文件：

- `../../40-references/thinkers/*/research-dossier.json`
- `../thinker-content/person-card-system/drafts/*/person-card-draft.json`
- `../../20-contracts/person-research-dossier.schema.md`
- `../thinker-content/person-card-system/person-card-draft.schema.md`

## Pipeline

```text
Research Dossier + Person Card Draft
  -> Dimension Extraction
  -> Person Quiz Profiles
  -> Question Blueprint
  -> Question Drafting
  -> Option Weighting
  -> Replay Matrix
  -> QA/Safety Review
  -> Scoring-System Handoff
```

## Modules

### 1. Dimension Extraction

从 `thinkingMoves`、`decisionHeuristics`、`differentiationPoints`、`thinkingTags` 中抽象出系列共用维度。维度必须能同时区分多个思想家，不能只是某个人物的标签同义词。

当前输出：`dimension-candidates.md`

### 2. Person Quiz Profiles

为每个人物建立题目系统可用的测验画像，包括核心维度位置、强识别思维动作、相邻区分对象和必须覆盖的题目场景。

当前契约：`quiz-contract.schema.md`

### 3. Question Blueprint

先定义题目目的，再写题干。每道题必须说明：

- 它测哪些维度。
- 它区分哪些人物。
- 它是否来自 case seed。
- 它的风险等级。
- 它要交给评分系统的解释标签。

### 4. Question Drafting

题目以现代场景判断题为主，案例题干为辅。题目不测试哲学知识，不要求用户知道人物原典。

当前输出：`question-style-guide.md`、`question-bank-poc.md`

### 5. Option Weighting

每个选项同时提供：

- `dimensionWeights`：影响用户思维画像。
- `personWeights`：影响人物匹配。
- `explanationKeys`：供报告解释“为什么像这个人”。
- `sourceClaimIds`：供 QA 回溯。

当前输出：`option-weighting-rules.md`

### 6. Hidden Trigger Drafting

隐藏人物不靠随机，也不只是总分最高，而靠可解释的极端组合、矛盾组合或稀有路径组合触发。

当前输出：`hidden-trigger-rules-draft.md`

### 7. Replay Matrix

题库必须配套样例答案矩阵。每个常规人物至少 2 条典型路径；隐藏人物至少 2 条触发路径；还要有混合、边界和低置信样例。

当前输出：`replay-matrix-draft.md`

## First Milestone

本阶段不追求完整 12+6 题库，而是完成 5 人 proof-of-concept：

- 6 个思维维度候选。
- 8 道 POC 题。
- 5 个常规人物测验画像。
- 1 套权重规则。
- 5 条典型 replay path。
- 给 scoring-system 的接口草案。

## Non-Goals

- 不实现评分代码。
- 不直接修改人物卡事实描述。
- 不把 `caseType: metaphor` 或 `textual-example` 写成历史事实。
- 不把测试写成哲学知识问答。
- 不发布未经 QA/Safety 审核的用户可见题目。
