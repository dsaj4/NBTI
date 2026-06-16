# Question Writing Scaffold

更新时间：2026-05-18  
状态：DRAFT

## Purpose

`question-writing-scaffold` 是题目设计系统的写作辅助层。它不改变维度、权重或评分逻辑；它负责把已经定义好的测量意图，改写成更有趣、更生动、更简单、用户更愿意答的题目。

核心原则：

> 先保证题目能测，再让题目好玩。趣味是表达层，评估效力是结构层。

## Creative Principles

NBti 题目必须默认采用“SBTI 级别的入口趣味 + NBti 级别的思维测量”：

- 每道题先给用户一个能立刻代入的小事故：会议、群聊、日程、朋友建议、机会选择、项目冒烟。
- 题干像截图标题，控制在 1-2 句内；不要用解释性长段落提前讲道理。
- 选项像四个按钮，每个按钮都应该是一个真实可执行动作，而不是“我比较理性/我比较叛逆”。
- 每个选项都要有一个轻微记忆点：反差、现代物件、短比喻、口语节奏，至少占一个。
- 梗只能做入口，不能做答案。读者笑一下之后，仍能看出这是四种不同思维动作。
- 允许轻吐槽用户脑回路，但不羞辱、不诊断、不制造能力优越感。
- 哲学术语留在后台字段；用户可见文案优先说“你会怎么处理这件事”。

## Files

- `voice-guide.md`：NBti 题目语气规范。
- `question-patterns.md`：题干和选项模板。
- `rewrite-flow.md`：从测量蓝图到趣味题目的改写流程。
- `effectiveness-guardrails.md`：防止趣味化损害评估效力的规则。
- `question-rubric.md`：题目评分标准。
- `risk-rules.md`：禁用表达、人物风险、案例风险。
- `examples.md`：基于 5 人 POC 的改写示例。

## Reference From SBTI

SBTI 的问题设计可借鉴的是“互联网原生题感”，不是它的四轴测量模型：

- 题干短，常从一个具体日常场景进入。
- 选项像真实反应，而不是抽象性格标签。
- 轻微夸张，制造截图和转发记忆点。
- 每个选项背后仍有稳定权重，不是纯段子。
- 问题节奏轻，结果解释再承接深度。

NBti 的差异：

- SBTI 测梗人格，NBti 测思维动作。
- SBTI 可以更荒诞，NBti 要保留人物研究来源和可解释匹配。
- NBti 选项必须能回到 `dimensionWeights`、`personWeights`、`sourceClaimIds`。

## Default Voice

```ts
type QuestionVoiceProfile = {
  humorLevel: 4;
  clarityLevel: 5;
  vividnessLevel: 5;
  philosophicalDensity: 1;
  measurementStrictness: 5;
  roastLevel: 2;
};
```

解释：

- 简单，但不幼稚。
- 有画面，但不喧宾夺主。
- 有明确互联网题感，但不靠梗遮住测量点。
- 不考知识，不堆术语。
- 每个选项都要像一个正当的思考路径。

## SBTI-Level Fun Gate

进入题库前，题目必须通过以下检查：

- 删除权重后，用户仍愿意点开下一题。
- 任取一个选项，都能改写成“我会先……”的动作句。
- 至少两个选项有可截图的短语，但没有任何选项只是段子。
- 每个选项的趣味表达都能回到 `dimensionWeights`、`personWeights`、`explanationKeys`。
- 如果题干像职场培训题，必须重写；如果选项像哲学考试，必须重写。

## Prompt Contract

每次让 LLM 改写题目时，必须提供：

- 原始题目蓝图：目标维度、区分人物、测量意图。
- 原始选项意图：每个选项对应的思维动作和权重意图。
- 来源锚点：`sourceDossierIds`、`sourceClaimIds`、`caseSeedIds`。
- 风险约束：人物风险、案例风险、禁用表达。
- 风格参数：voice profile、题型模板。
- 输出格式：题干、选项、改写说明、自评分。

## Output Rule

脚手架只能输出 `DRAFT`。进入题库前，必须由 `quiz-design` 检查权重一致性，并由 `qa-safety` 检查风险。

## External API Experiment

当需要比较不同外部模型的题目改写能力时，使用：

```text
nbti/10-workspaces/writing-style-lab
```

规则：

- 外部模型只能改写题干和选项表达，不能修改 `dimensionWeights`、`personWeights`、`explanationKeys`、`sourceClaimIds`。
- 每个 provider 的输出都必须保留“测量意图说明”和“自评分”。
- 实验结果先进入 `writing-style-lab/runs/`，人工复核后才能同步回题库。
- 如果某个模型的文案更好笑但削弱区分度，优先淘汰。
