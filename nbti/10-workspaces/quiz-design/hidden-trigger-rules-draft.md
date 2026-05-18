# Hidden Trigger Rules Draft

更新时间：2026-05-18  
状态：IDEA

## Position

隐藏人物触发不在 5 人 POC 中正式启用。本文件先定义机制，等 6 个隐藏思想家确定后再填具体规则。

## Rule Types

### 1. Extreme Dimension Pattern

某些维度极端高或极端低，并且 top1 常规人物置信度不足时触发。

示例：

```text
D3_VALUE_REVALUATION high
D6_SELF_CREATION high
D5_PRINCIPLE_VS_DETOUR high
top1 margin < threshold
```

### 2. Contradictory Pattern

两个通常相反的倾向同时强，例如：

- 强概念澄清 + 强情势顺应。
- 强结构批判 + 强最少动作。
- 强价值重估 + 强原则承担。

这种类型适合隐藏思想家或复合型结果。

### 3. Rare Option Chain

连续选择一组低频但高一致性的选项，例如每次都选择“先退一步看语言/结构/价值背后的东西”，但不稳定落入任何常规人物。

### 4. Tie-Breaker Confirmation

当用户接近隐藏规则时，追加 1-2 道不暴露目的的确认题。

## Rule Draft Shape

```ts
type HiddenTriggerRuleDraft = {
  id: string;
  hiddenPersonId: string;
  conditions: [
    { type: "dimension-threshold", expression: "D3_VALUE_REVALUATION >= 75" },
    { type: "contrast-pattern", expression: "D1_CONCEPT_VS_SITUATION >= 65 && D4_INTERVENTION_VS_MINIMAL_ACTION <= 35" }
  ];
  minConfidence: 0.72;
  explanation: "用户呈现出同时拆解价值与拒绝硬推的稀有组合。";
};
```

## Trigger Governance

- 隐藏结果必须可解释，不允许随机。
- 隐藏规则优先级高于常规结果，但必须保留 `secondaryPersonIds`。
- 每个隐藏人物至少需要 2 条独立 replay path。
- 首版隐藏触发率目标建议为 `5% - 12%`，上线后根据数据调整。
- 隐藏结果不能只是“小众人物奖励”，必须反映真实回答模式。

## Pending Inputs

- 6 个隐藏思想家名单。
- 每个隐藏思想家的 `PersonResearchDossier`。
- 与 12 个常规人物的区分点。
- QA/Safety 对隐藏人物风险的审核规则。
