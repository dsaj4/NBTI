# Replay Matrix Draft

更新时间：2026-05-18  
状态：DRAFT  
范围：5 人 POC

## Purpose

样例答案矩阵用于验证题库和权重是否能稳定产出预期人物。当前先用 8 道 POC 题设计典型路径；等选项权重补齐后，交给 `scoring-system` 实现回放测试。

## Question IDs

- `Q1_REASONABLE`
- `Q2_REPEATED_FAILURE`
- `Q3_OVERPACKED_PLAN`
- `Q4_LIFE_VALUE`
- `Q5_PRINCIPLE_COST`
- `Q6_SURFACE_PATCH`
- `Q7_STRONG_OPPONENT`
- `Q8_BEAUTIFUL_ADVICE`

## Replay Personas

### RP-SOCRATES-01

- 目标结果：`socrates`
- 标签：定义追问与原则承担
- 答案：
  - Q1 A
  - Q2 C
  - Q3 D
  - Q4 B
  - Q5 A
  - Q6 D
  - Q7 C
  - Q8 A
- 预期 top3：`socrates`, `plato`, `nietzsche`
- 预期维度：D1 high, D5 high
- 备注：应稳定命中“追问型清醒者”。

### RP-LAOZI-01

- 目标结果：`laozi`
- 标签：减少干预与留白顺势
- 答案：
  - Q1 B
  - Q2 D
  - Q3 A
  - Q4 D
  - Q5 B
  - Q6 C
  - Q7 A
  - Q8 D
- 预期 top3：`laozi`, `socrates`, `plato`
- 预期维度：D1 low, D4 low, D5 low
- 备注：应避免被误判为“逃避”，报告解释必须强调“最少动作”。

### RP-PLATO-01

- 目标结果：`plato`
- 标签：理想模型与上层结构
- 答案：
  - Q1 D
  - Q2 C
  - Q3 B
  - Q4 B
  - Q5 A
  - Q6 A
  - Q7 C
  - Q8 C
- 预期 top3：`plato`, `socrates`, `marx`
- 预期维度：D2 low, D1 mid-high
- 备注：当前 POC 中柏拉图与苏格拉底容易相近，需要 tie-breaker。

### RP-MARX-01

- 目标结果：`marx`
- 标签：结构分析与表象背面
- 答案：
  - Q1 C
  - Q2 A
  - Q3 C
  - Q4 C
  - Q5 D
  - Q6 B
  - Q7 D
  - Q8 C
- 预期 top3：`marx`, `plato`, `socrates`
- 预期维度：D2 high, D4 high, D6 low
- 备注：Q3 C 当前是 future Aristotle 占位，正式版需替换或降权。

### RP-NIETZSCHE-01

- 目标结果：`nietzsche`
- 标签：价值重估与自我创造
- 答案：
  - Q1 A
  - Q2 B
  - Q3 B
  - Q4 A
  - Q5 C
  - Q6 A
  - Q7 B
  - Q8 B
- 预期 top3：`nietzsche`, `plato`, `socrates`
- 预期维度：D3 high, D4 high, D6 high
- 备注：需要 QA 确保解释不滑向强者崇拜。

## Boundary Paths

### RP-MIXED-SOCRATES-PLATO

- 目标：触发 tie-breaker
- 答案：Q1 A, Q2 C, Q3 B, Q4 B, Q5 A, Q6 A, Q7 C, Q8 C
- 预期：`socrates` 与 `plato` margin 小。
- 需要追加题：定义追问 vs 理想建模。

### RP-MIXED-MARX-NIETZSCHE

- 目标：触发 tie-breaker
- 答案：Q1 C, Q2 B, Q3 C, Q4 A, Q5 D, Q6 B, Q7 D, Q8 B
- 预期：`marx` 与 `nietzsche` margin 小。
- 需要追加题：结构来源 vs 价值来源。

## Required Next Work

- 等 `option-weighting-rules.md` 细化到每个 POC 选项后，补齐机器可读 JSON。
- scoring-system 需要定义 margin 阈值。
- QA/Safety 需要审核边界路径的报告文案，避免混合型用户被解释得过窄。
