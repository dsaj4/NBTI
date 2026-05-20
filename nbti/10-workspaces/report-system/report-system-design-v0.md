# Report System Design v0

更新时间：2026-05-18  
状态：DRAFT  
负责人：Report Agent  
范围：思想家系列 5 人 POC，预留 12+6 与隐藏思想家扩展

## 1. 工作职责

`report-system` 负责把评分结果、人物卡草稿和系列内容素材组合成用户可读、可分享、可被前端稳定渲染的报告。

本系统负责：

- 定义报告信息架构：结果标题、人物卡、思维场景卡、解释分析、可借鉴动作、分享与官网承接。
- 将 `ScoreResult.explanationKeys` 映射到解释片段，说明“为什么像这位思想家”。
- 设计常规结果、低置信结果、tie-breaker 结果和隐藏思想家结果的呈现策略。
- 输出前端可消费的 `ReportPayload` 草案。
- 输出 OG/分享文案、官网承接文案和报告页免责声明。
- 为 QA/Safety 提供可审核、可回溯的文案与字段。

本系统不负责：

- 实时自由生成用户报告作为首版默认方案。
- 修改评分权重、隐藏触发规则或题目含义。
- 重新调研人物事实。
- 宣称心理诊断、人物真实内心、人物授权或人物智能体已上线。

## 2. 输入材料

首版报告系统读取四类输入：

### 2.1 `ScoreResult`

来自 `scoring-system`：

```ts
type ScoreResult = {
  seriesId: string;
  seriesVersion: string;
  scoringVersion: string;
  primaryPersonId: string;
  secondaryPersonIds: string[];
  isHiddenResult: boolean;
  hiddenPersonId?: string;
  triggeredRuleIds: string[];
  dimensionScores: Record<string, number>;
  dimensionShape: Record<string, "low" | "mid" | "high">;
  top1Score: number;
  top2Score: number;
  margin: number;
  confidenceLevel: "high" | "medium" | "low" | "tie-breaker-needed";
  lowConfidenceReason?: "narrow-margin" | "insufficient-coverage" | "hidden-conflict";
  tieBreakerGroupId?: string;
  explanationKeys: string[];
  selectedAnswerTrace: AnswerTrace[];
};
```

报告系统只展示用户需要理解的部分；`diagnostics` 默认不进入用户侧报告。

### 2.2 `PersonCardDraft`

来自 `thinker-content/person-card-system`：

- `display.displayName`
- `display.resultName`
- `display.tagline`
- `display.oneSentenceModel`
- `display.thinkingTags`
- `copy.hitText`
- `copy.strengths`
- `copy.funnyRisks`
- `copy.signatureScene`
- `copy.learnableMove`
- `copy.shareLine`
- `copy.safetyNote`
- `traceability`

人物卡草稿仍是 `DRAFT/REVIEW/READY` 流程中的内容。上线报告只能使用 QA/Safety 通过的版本。

### 2.3 `ReportCopyMap`

报告系统需要维护一张解释片段表，将评分解释 key 映射成报告文案：

```ts
type ReportCopyMap = {
  explanationFragments: Record<string, ExplanationFragment>;
  dimensionFragments: Record<string, DimensionFragment>;
  confidenceFragments: Record<string, ConfidenceFragment>;
  hiddenRuleFragments: Record<string, HiddenRuleFragment>;
};
```

示例 key：

- `move.definition-check`
- `move.reduce-intervention`
- `move.ideal-model`
- `move.structure-backside`
- `move.value-genealogy`
- `move.principle-cost`
- `move.flexible-detour`

### 2.4 产品与安全口径

- 纯免费报告。
- 官网承接固定为 `http://visiontreeai.com/`。
- 报告页尾部包含转发动作与推荐系列入口。
- 必须可见免责声明：娱乐测试、公开材料抽象、非心理诊断、非授权背书。

## 3. 报告结构

推荐首版报告按 8 个模块组合：

1. `heroResult`：主结果区  
   展示“你的脑回路更接近：苏格拉底式追问型清醒者”，包含人物名、结果名、tagline、匹配度展示和轻免责声明入口。

2. `personCard`：人物卡  
   复用人物卡草稿中的结果名、标签、一句话模型、主命中文案。报告页版本应比分享卡更克制，少一点梗，多一点解释。

3. `whyMatched`：为什么像  
   根据 `explanationKeys` 选 3 到 5 条解释片段，优先解释用户的思维动作，而不是重复人物介绍。

4. `dimensionShape`：你的思维形状  
   展示 3 条最有区分度的维度倾向。不要把维度写成优劣判断，只写“你更习惯怎样处理问题”。

5. `signatureScene`：思维场景卡  
   使用 `PersonCardDraft.copy.signatureScene`，并按 `caseType` 和 `historicityRisk` 加安全措辞。隐喻、文本案例、传统叙事不得写成确定史实。

6. `learnableMove`：可借鉴动作  
   一条轻成长建议，强调“可以试试这种思维动作”，不写人生建议或适合/不适合判断。

7. `nearbyResults`：相邻思想家  
   展示 1 到 2 个备选结果。高置信时作为“你也有一点像”；低置信时作为“双结果/边界结果”解释。

8. `actions`：分享、官网、推荐系列  
   包含分享标题、分享描述、OG 文案、官网按钮、推荐新系列入口。

## 4. `ReportPayload` 草案

```ts
type ReportPayload = {
  id: string;
  generatedAt: string;
  series: {
    id: string;
    version: string;
    title: string;
  };
  result: {
    primaryPersonId: string;
    displayName: string;
    resultName: string;
    tagline: string;
    matchLabel: string;
    confidenceLevel: "high" | "medium" | "low" | "tie-breaker-needed";
    isHiddenResult: boolean;
    triggeredRuleIds: string[];
  };
  modules: {
    heroResult: HeroResultModule;
    personCard: PersonCardModule;
    whyMatched: WhyMatchedModule;
    dimensionShape: DimensionShapeModule;
    signatureScene: SignatureSceneModule;
    learnableMove: LearnableMoveModule;
    nearbyResults: NearbyResultModule;
    actions: ReportActionModule;
  };
  safety: {
    disclaimer: string;
    sourceModeNote: string;
    qaRequired: boolean;
    traceability: ReportTraceability;
  };
};
```

模块内容只从结构化素材表和已审核草稿组合，不调用实时生成模型。

## 5. 结果呈现规则

### 5.1 高/中置信常规结果

默认展示一个主结果，备选结果放在“你也带一点这些脑回路”。

文案公式：

```text
你的回答更接近一种 {displayName} 式的 {resultName}。
不是说你就是 {displayName}，而是你的选择里反复出现了 {topExplanationMove}。
```

### 5.2 低置信结果

当 `confidenceLevel: "low"` 且 `lowConfidenceReason: "narrow-margin"`：

- 主标题仍给出 top1。
- 在解释区增加“边界提示”。
- 展示 top2，强调这是相邻思维路径，不说系统不准。

推荐文案：

```text
这次结果离另一个思想家很近。你更靠近 {primaryResultName}，但也明显带着 {secondaryResultName} 的处理方式。
```

### 5.3 Tie-breaker-needed

如果产品首版不做追加题，报告页可展示“双结果卡”。如果后续 UX 决定追加题，报告系统只负责提供双结果预览文案和追问后的报告组合。

当前建议：首版 POC 先展示“双结果/边界报告”，避免为了追加题打断完成体验。

### 5.4 隐藏思想家结果

隐藏结果不是随机彩蛋，必须解释触发依据。

隐藏结果模块额外包含：

- `hiddenBadge`：例如“隐藏结果”
- `triggerExplanation`：来自 `triggeredRuleIds` 的用户可读解释
- `regularFallback`：常规 top1 作为“表层相近结果”

文案边界：

```text
你触发的不是随机彩蛋，而是一组比较少见的回答组合：{triggerExplanation}。
常规结果里你也接近 {regularFallback}，但隐藏规则捕捉到的是另一条更锋利的思维路径。
```

## 6. 文案语气

首版报告语气采用：

```ts
{
  resultNameStyle: "internet",
  jokeDensity: "low-to-medium",
  sceneStyle: "cinematic",
  userAddress: "你",
  riskTone: "soft"
}
```

报告页比分享卡更稳：可以有记忆点，但不能为了梗牺牲解释。

推荐写法：

- “你的回答更接近一种苏格拉底式思维动作。”
- “这更像是一种处理问题的倾向。”
- “这个公开案例可以被理解为……”
- “你可能更熟悉这种思考路径。”

禁止写法：

- “你就是苏格拉底。”
- “这说明你的人格是……”
- “某某真实内心是……”
- “你天生适合……”
- “某人物认可了这个测试。”

## 7. 分享与官网承接

### 7.1 分享文案

分享标题遵循三种模板：

```text
我的思想家脑回路是：{resultName}
我测出了 {displayName} 式脑回路
原来我不是想太多，我是 {resultName}
```

分享描述：

```text
NBti 测的是你如何思考，不是给你贴人格标签。来看看你的脑回路更接近哪位思想家。
```

隐藏结果分享标题：

```text
我测出了隐藏思想家：{displayName}
```

### 7.2 官网承接文案

按钮文案：

```text
去 VisionTree 看更多思维模型
```

辅助文案：

```text
NBti 是 VisionTree 的趣味入口。这里先帮你看见一种思维路径，更多认知增强体验可以从官网继续了解。
```

禁止写：

- “和苏格拉底智能体对话”
- “进入你的人物 AI”
- “解锁完整人格诊断”

除非后续总控确认对应能力已经上线。

## 8. QA/Safety 检查点

每个报告结果上线前至少检查：

- 人物卡状态为 `READY` 或明确通过 QA/Safety。
- `signatureScene.caseType` 的措辞符合风险规则。
- 每个解释片段能追溯到 `explanationKeys`、`sourceClaimIds` 或人物卡 traceability。
- 没有心理诊断、真实内心、授权背书、优越感表达。
- 隐藏结果解释不依赖随机、玄学或实时生成。
- 低置信结果不呈现为系统失败，也不强行解释得过窄。
- 免责声明在报告页可见。

## 9. 前端交接

前端不应自己拼接关键风险文案。报告系统提供完整 `ReportPayload` 后，前端负责：

- 按模块渲染。
- 控制移动端可读性和分享卡截图。
- 对 `isHiddenResult`、`confidenceLevel` 使用不同视觉状态。
- 记录官网点击、分享点击、推荐系列入口点击。

前端必须支持的状态：

- 常规结果。
- 隐藏结果。
- 低置信边界结果。
- 缺少人物卡素材时的安全降级。
- 推荐系列入口。

## 10. 错误与降级

| 场景 | 处理 |
|---|---|
| 找不到 `primaryPersonId` 对应人物卡 | 不生成用户报告，返回可恢复错误 |
| `explanationKeys` 为空 | 使用人物默认 `oneSentenceModel` + `strengths`，并标记 QA warning |
| explanation key 未映射 | 忽略未知 key，记录 warning |
| 低置信但无 secondary result | 展示主结果，不展示边界模块，记录 warning |
| 隐藏规则命中但无隐藏文案 | 不展示隐藏徽章，回退常规结果，并记录 QA blocking issue |
| 人物卡未通过 QA | 不进入发布内容包 |

## 11. 首版落地优先级

P0：

- 定义 `ReportPayload`。
- 为 5 人 POC 生成固定报告模板。
- 建立 `explanationKeys -> explanationFragments` 映射。
- 支持常规结果和低置信边界结果。
- 输出分享标题、分享描述、官网承接文案和免责声明。

P1：

- 支持隐藏思想家结果呈现。
- 支持双结果报告模块。
- 为 QA/Safety 输出 traceability 汇总。
- 与前端确定移动端模块顺序和分享卡字段。

P2：

- 支持 12+6 正式人物池。
- 支持多系列报告模板差异。
- 支持 A/B 测试不同标题和分享文案，但必须保持同一 `ScoreResult` 的主解释稳定。

## 12. 待确认问题

- 低置信结果首版是否直接展示“双结果”，还是进入追加 tie-breaker。
- `matchLabel` 是否展示数值匹配度，还是只展示“高匹配/接近/边界”。
- 分享卡是否需要单独的短版 `ShareCardPayload`。
- 正式 12+6 人物名单确定后，是否为隐藏结果设计独立视觉徽章。
- `ReportPayload` 是否由后端生成，还是前端基于内容包本地组合。建议后端或 shared package 生成，避免多端文案漂移。

## 13. 结论

报告系统 v0 的核心取舍是：首版报告不是实时生成文章，而是“评分结果 + 人物卡素材 + 解释片段 + 安全口径”的结构化组合。这样牺牲一部分深度个性化，但换来可审核、可回放、可分享和可稳定开发。

报告的用户体验目标不是证明用户“是什么人”，而是让用户能复述：

```text
我更接近哪位思想家的公开思维模型；
我像在哪里；
这种思维动作在场景中如何发生；
我可以带走一个什么小动作；
如果想继续了解 VisionTree，可以去哪里。
```
