# Card Copy Scaffold

更新时间：2026-05-18

## Purpose

`card-copy-scaffold` 是人物卡系统的内容创作辅助层。它不定义人物卡字段，也不提供人物事实；它负责让 LLM 在稳定约束下写出有趣、准确、可复用、可调整的文案。

核心原则：

> 不要只要求 LLM “写得有趣”，而要给它任务、素材、风格样例、字段模板、禁用表达、评分标准和迭代流程。

## Files

- `voice-guide.md`：NBti 人物卡语气规范。
- `copy-patterns.md`：标题、tagline、主描述、轻吐槽、场景小剧场、分享句模板。
- `copy-rubric.md`：文案评分标准。
- `risk-rules.md`：禁用表达、风险表达、替代表达。
- `examples.md`：苏格拉底、老子样例。

## Default Voice

```ts
type VoiceProfile = {
  humorLevel: 3;
  depthLevel: 4;
  internetNativeLevel: 3;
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
