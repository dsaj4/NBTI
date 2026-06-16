# Demo Event Store Schema

更新时间：2026-05-21  
状态：POC / local-only

## Scope

真实 demo 阶段只使用前端本地内存 store，用于验证用户路径和事件字段。它不是生产埋点系统，不写入远端服务，不采集 IP、真实姓名、手机号或邮箱。

## DemoEvent

```ts
type DemoEvent = {
  eventName:
    | "nbti_quiz_started"
    | "nbti_answer_selected"
    | "nbti_quiz_completed"
    | "nbti_report_viewed"
    | "nbti_share_clicked"
    | "nbti_visiontree_clicked"
    | "nbti_recommendation_submitted";
  timestamp: string;
  seriesId: string;
  seriesVersion: string;
  seriesContentHash: string;
  sessionId: string;
  payload?: Record<string, unknown>;
};
```

Required context fields come from `30-series-packs/thinkers-poc/series-pack.json`:

- `seriesId`
- `seriesVersion`
- `seriesContentHash`
- `sessionId`
- `timestamp`

Forbidden payload fields:

- `name`
- `realName`
- `phone`
- `email`
- `ip`
- precise location
- psychological diagnosis labels

## DemoRecommendation

```ts
type DemoRecommendation = {
  id: string;
  status: "RECEIVED";
  submittedAt: string;
  seriesName: string;
  peopleOrCircle: string;
  reason: string;
  vibe?: string;
  contact?: string;
};
```

Validation:

- `seriesName`: required, max 40 chars.
- `peopleOrCircle`: required, max 80 chars.
- `reason`: required, max 160 chars.
- `vibe`: optional, max 80 chars.
- `contact`: optional, max 80 chars.

The frontend defaults to anonymous submission. If `contact` is filled, it is stored only inside the local recommendation record, not copied into analytics events.
