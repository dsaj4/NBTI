# Person Card Risk Rules

更新时间：2026-05-18

## Hard Bans

禁止写：

- “你就是苏格拉底/老子。”
- “苏格拉底真实内心是……”
- “老子的人格是……”
- “这说明你适合/不适合某种人生。”
- “这个结果证明你比别人更理性/更高级。”
- “某人物认可/授权了本测试。”

## Required Rewrites

| 风险表达 | 替代表达 |
|---|---|
| 你就是苏格拉底 | 你的回答更接近一种苏格拉底式思维动作 |
| 老子的真实想法是 | 在《道德经》式的公开文本模型中 |
| 这证明你人格如何 | 这更像是一种处理问题的倾向 |
| 他当时一定是因为 | 这个公开案例可以被理解为 |
| 你天生适合 | 你可能更熟悉这种思考路径 |

## Case Risk Rules

- `caseType: verified-history`：可以作为历史场景，但仍避免心理动机断言。
- `caseType: traditional-biography`：必须写“传统叙事中”或“据某文本记载”。
- `caseType: textual-example`：必须写成文本案例，不写成真实经历。
- `caseType: metaphor`：必须写成隐喻，不写成事件。
- `caseType: later-legend`：默认不进入用户可见主场景，除非 QA/Safety 批准。

## Safety Note Template

```text
本结果是基于公开文本和传统材料抽象出的思维模式匹配，不是心理诊断，也不代表人物本人授权或真实内心。
```
