# Card Copy Scaffold

更新时间：2026-05-18

## Purpose

`card-copy-scaffold` 是人物卡系统的内容创作辅助层。它不定义人物卡字段，也不提供人物事实；它负责让 LLM 在稳定约束下写出有趣、准确、可复用、可调整的文案。

核心原则：

> 不要只要求 LLM “写得有趣”，而要给它任务、素材、风格样例、字段模板、禁用表达、评分标准和迭代流程。

## Creative Principles

NBti 人物卡文案必须接近 SBTI 的分享能量，但保留思想家系列的可信边界：

- 先写“用户脑回路被说中”，再写“这接近某位思想家的公开思维模型”。
- 每张卡至少要有 1 个可截图短句、1 个轻吐槽、1 个可学动作。
- 结果名要像互联网称号，不像课程章节名；tagline 要能单独放进分享卡。
- `hitText` 前半段负责命中用户，后半段负责给出优势和轻微代价。
- `funnyRisks` 必须好笑但不贬低，像“过量使用的思维动作”，不是人格缺陷。
- `signatureScene` 只做思维模型转译，不做传记猎奇，不写人物真实内心。
- 所有“有趣”都必须能回到 `sourceClaimIds`、`caseSeedIds` 或 `riskNoteIds`。

## Files

- `voice-guide.md`：NBti 人物卡语气规范。
- `copy-patterns.md`：标题、tagline、主描述、轻吐槽、场景小剧场、分享句模板。
- `copy-rubric.md`：文案评分标准。
- `risk-rules.md`：禁用表达、风险表达、替代表达。
- `examples.md`：苏格拉底、老子样例。

## Default Voice

```ts
type VoiceProfile = {
  humorLevel: 4;
  depthLevel: 4;
  internetNativeLevel: 4;
  academicDensity: 2;
  roastLevel: 2;
  historicalStrictness: "balanced";
};
```

解释：

- 有趣，但不油。
- 有深度，但不论文。
- 能分享，但不廉价。
- 有轻吐槽，但不攻击用户或人物。
- 对历史人物保持可追溯和谨慎。

## SBTI-Level Share Gate

人物卡进入 `SeriesPack` 前必须通过：

- 只看 `resultName + tagline`，用户也能感到“这张卡有梗且像我”。
- `hitText` 里至少有一句能被用户转发时截出来。
- `strengths` 是能力动作，不是抽象美德。
- `funnyRisks` 是过量动作，不是羞辱标签。
- `learnableMove` 能被用户当天拿去用。

## Creation Flow

```text
PersonResearchDossier
  -> Extract material pack
  -> Select copy patterns
  -> Generate 3 variants
  -> Score with rubric
  -> Select best variant
  -> Safety rewrite
  -> Output PersonCardDraft
```

## Prompt Contract

每次让 LLM 生成人物卡文案时，必须提供：

- 任务：生成哪个字段。
- 受众：年轻化泛流量用户。
- 输入材料：claim、case、risk、source ids。
- 风格：voice profile。
- 模板：copy pattern ids。
- 禁区：risk rules。
- 输出格式：对应 `PersonCardDraft` 字段。
- 自评：rubric scores 和修改建议。

## External API Experiment

当需要比较不同外部大模型的中文互联网文案能力时，不直接让模型改写权威 draft。先把任务交给：

```text
nbti/10-workspaces/writing-style-lab
```

推荐流程：

1. 从本 scaffold 抽取 `sourceText`、`voice profile`、`copy pattern ids`、`risk rules`。
2. 写成 `StyleExperimentTask`。
3. 用 `writing-style-lab` 同时调用多个 provider。
4. 对比 `screenshotLine`、`hitText`、`funnyRisks` 和本地评分。
5. 人工选择候选后，再回到 `PersonCardDraft` 和 QA/Safety。

外部模型输出只能作为候选，不是发布权威源。
