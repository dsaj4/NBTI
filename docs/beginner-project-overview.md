# NBTI 项目新手说明

更新时间：2026-05-21

这份说明面向第一次接触本仓库的人，重点解释“这个项目在做什么”以及“用户从开始测试到看到报告，中间发生了什么”。它不会展开函数内部实现，先帮你建立一张清晰的流程地图。

## 一句话

NBTI 是 VisionTree 的一个趣味入口：用户完成一组“思想家系列”问题后，系统会根据答案匹配一个公开思维风格模型，生成可阅读、可分享的报告，并引导用户继续了解 VisionTree。

## 类比

可以把这个项目想成一台“可换主题的测试机”：

- `SeriesPack` 像一盒测试卡带，里面装着题目、选项权重、人物资料、报告文案和分享素材。
- 前端页面像游戏机，把这盒卡带读出来，展示给用户答题。
- 评分系统像计分器，把用户答案换算成“更像哪位思想家”。
- 报告系统像排版器，把计分结果和人物素材组合成用户能看懂的报告。
- 事件与推荐入口像本地记录本，用来观察 demo 里发生了什么。

这个类比不完全等价：正式产品未来可能有更多后台、审核、持久化和多系列能力；当前仓库里的重点是本地可跑通的 POC demo。

## 项目地形

```text
vision-test
+-- README.md                         -> 项目总入口，说明 NBTI 与 SBTI 的关系
+-- nbti-core-concept.md              -> 产品为什么存在，面向谁，边界是什么
+-- nbti-system-architecture.md       -> 系统应该如何拆分和协作
+-- SBTI/                             -> 参考仓库，不是 NBTI 主实现
+-- nbti/
    +-- 00-governance/                -> 项目状态、决策、发布门禁
    +-- 10-workspaces/                -> 各子系统工作区
    |   +-- frontend/                 -> 用户页面和 demo 站点
    |   +-- scoring-system/           -> 把答案算成匹配结果
    |   +-- report-system/            -> 把匹配结果组装成报告
    |   +-- quiz-design/              -> 题目设计材料
    |   +-- thinker-content/          -> 思想家内容和人物卡草稿
    |   +-- backend-data/             -> 本地事件和推荐数据契约
    |   +-- qa-safety/                -> QA 与安全检查
    +-- 20-contracts/                 -> 共享数据契约
    +-- 30-series-packs/              -> 可被运行时直接消费的系列内容包
    +-- 40-references/                -> 思想家研究资料和来源
```

### 新手先记住三件事

1. 当前主项目是 `NBTI`，不是 `SBTI`。`SBTI/` 是参考项目。
2. 当前真实 demo 的唯一内容源是 `nbti/30-series-packs/thinkers-poc/series-pack.json`。
3. 用户主流程是：读内容包 -> 答题 -> 评分 -> 生成报告 -> 分享/推荐/记录事件。

## 主要能力

| 能力 | 用户看到什么 | 主要文件 |
|---|---|---|
| 进入测试 | 首页展示思想家系列和开始按钮 | `nbti/10-workspaces/frontend/demo-app/src/components/HomePage.jsx`（待实现） |
| 完成答题 | 8 道单选题、进度条、上一题/下一题 | `nbti/10-workspaces/frontend/demo-app/src/components/QuizPage.jsx`（待实现） |
| 计算结果 | 用户不会直接看到算法，只看到主匹配和置信提示 | `nbti/10-workspaces/scoring-system/src/scoring.js` |
| 生成报告 | 主结果、为什么像、维度形状、场景卡、相邻结果 | `nbti/10-workspaces/report-system/src/report.js` |
| 分享预览 | 可截图的结果卡 | `nbti/10-workspaces/frontend/demo-app/src/components/SharePreview.jsx`（待实现） |
| 官网承接 | 点击 VisionTree 官网链接 | `nbti/10-workspaces/frontend/demo-app/src/components/ReportPage.jsx`（待实现） |
| 推荐新系列 | 用户提交想看的新主题/人物圈层 | `nbti/10-workspaces/frontend/demo-app/src/runtime/recommendationStore.js`（待实现） |
| 本地事件记录 | demo 页面能看到开始、答题、完成、分享等事件 | `nbti/10-workspaces/frontend/demo-app/src/runtime/eventStore.js`（待实现） |

## 关键流程

```text
[SeriesPack 内容包]
          |
          v
[前端加载内容包]
          |
          v
[用户完成 8 题]
          |
          v
[scoreAnswers 评分]
          |
          v
[generateReportPayload 生成报告数据]
          |
          v
[ReportPage 渲染报告]
          |
          +--> [分享预览]
          +--> [VisionTree 官网链接]
          +--> [推荐新系列表单]
          +--> [本地事件日志]
```

### 走一遍用户旅程

1. 用户打开 demo 页面。
   - 前端入口由 `App.jsx` 控制。
   - 页面先调用 `loadSeriesPack()` 读取思想家系列内容包。

2. 用户点击开始测试。
   - `App.jsx` 把当前页面状态切到 `quiz`。
   - `eventStore` 记录 `nbti_quiz_started`。

3. 用户逐题选择答案。
   - `QuizPage.jsx` 展示当前题目和选项。
   - `quizState.js` 保存当前题号、答案和是否漏答。
   - 每次选择都会记录 `nbti_answer_selected`。

4. 用户答完 8 题并生成报告。
   - `seriesRuntime.js` 调用 `scoreAnswers(seriesPack, answers, seriesPack.scoring)`。
   - 评分系统输出 `ScoreResult`，包含主匹配人物、维度分数、相邻结果、置信状态和解释线索。

5. 系统把评分结果变成报告。
   - `seriesRuntime.js` 再调用 `generateReportPayload(...)`。
   - 报告系统把 `ScoreResult`、人物卡和报告文案拼成 `ReportPayload`。

6. 用户看到报告页。
   - `ReportPage.jsx` 负责报告页大框架。
   - `ReportModules.jsx` 渲染主结果、为什么匹配、维度形状、思维场景、可带走动作、相邻结果和安全说明。

7. 用户继续操作。
   - 点分享：打开分享预览并记录 `nbti_share_clicked`。
   - 点官网：跳到 `http://visiontreeai.com/` 并记录 `nbti_visiontree_clicked`。
   - 提交推荐系列：校验字段长度，成功后状态为 `RECEIVED`，并记录 `nbti_recommendation_submitted`。

## 信息是怎么变形的

```text
题目和人物素材
  -> SeriesPack
  -> 用户答案 answers
  -> ScoreResult
  -> ReportPayload
  -> 页面模块和分享卡
```

| 材料 | 从哪里来 | 变成什么 | 被谁使用 |
|---|---|---|---|
| 题目与选项 | `series-pack.json` 的 `questions` | 页面上的 8 道题 | `QuizPage.jsx` |
| 选项权重 | `series-pack.json` 的 scoring 相关字段 | 维度分和人物分 | `scoreAnswers` |
| 思想家资料 | `series-pack.json` 的 `people`、`personCards` | 报告人物卡和场景卡 | `generateReportPayload` |
| 报告文案 | `series-pack.json` 的 `reportCopyMap` | 为什么匹配、置信说明等 | `generateReportPayload` |
| 用户答案 | 页面状态 `answers` | `ScoreResult` | `seriesRuntime.js` |
| 本地事件 | 用户点击和提交动作 | 事件列表 | `eventStore.js` / `EventLog.jsx` |
| 推荐表单 | 用户输入 | `RECEIVED` 推荐记录 | `recommendationStore.js` |

## 评分系统在做什么

新手可以先把评分理解成两条线合并：

```text
用户选项
  +--> 给若干思想家加直接分
  +--> 形成一组思维维度分
               |
               v
        与每位思想家画像比较
               |
               v
        综合成最终排序
```

当前 `scoreAnswers(...)` 会做这些事：

- 检查每道题是否有合法答案。
- 汇总选项上的维度权重，得到 `0..100` 的维度分。
- 汇总选项上的人物权重，得到直接人物分。
- 把用户维度分和人物画像维度做相似度比较。
- 按配置合并“直接人物分”和“维度相似度分”。
- 产出主结果、相邻结果、低置信或 tie-breaker 提示。
- 保留隐藏结果机制，但当前 `thinkers-poc` 内容包没有启用真实隐藏人物。

## 报告系统在做什么

报告系统不是现场自由写作文。它更像“按模板装配报告”：

```text
ScoreResult
  + personCards
  + reportCopyMap
  + series metadata
        |
        v
ReportPayload
  + heroResult
  + personCard
  + whyMatched
  + dimensionShape
  + signatureScene
  + learnableMove
  + nearbyResults
  + actions
  + safety
```

这样做的好处是：同一份答案、同一版内容包，应该得到稳定可回放的结果。也更容易做测试和 QA。

## 当前状态边界

```text
[已规划 POC]
  - 本地 demo 页面
  - 8 题答题流程
  - 统一 SeriesPack 消费
  - 评分与报告生成
  - 分享预览、官网链接、推荐入口、本地事件日志

[已验证]
  - scoring-system 测试通过
  - report-system 测试通过
  - frontend demo smoke test 尚待 `frontend/demo-app/` 落地后执行

[仍是草稿 / 非公开发布]
  - thinkers-poc SeriesPack 仍是 DRAFT/WARN
  - imageAssetBriefs 仍是 DRAFT
  - QA/Safety 还未给 public release 放行
  - 推荐和事件当前是本地内存记录，不是正式后台
```

## 常见误解

### 误解 1：`SBTI/` 是当前主项目

不是。`SBTI/` 是参考仓，用来借鉴趣味测试、结果页、分享机制等形态。NBTI 的主项目材料在 `nbti/` 和根目录的 `nbti-*.md` 文档里。

### 误解 2：页面自己决定用户像谁

不是。页面只负责展示问题、收集答案和渲染报告。真正决定结果的是 `scoring-system`，报告装配由 `report-system` 完成。

### 误解 3：报告是 AI 实时生成的

当前不是。报告来自结构化内容包和模板组合，不依赖实时自由生成。这是为了让 demo 稳定、可测试、可审核。

### 误解 4：当前 demo 已经可以公开发布

还不可以。Release Gate 当前是 `DRAFT / PENDING IMPLEMENTATION`，意思是内容包、规格和实施计划已准备好，但前端 demo、smoke test 和安全审核还没到公开发布级别。

## 想改东西时先看哪里

| 想改什么 | 先看这里 | 为什么 |
|---|---|---|
| 改项目定位或边界 | `nbti-core-concept.md` | 这里定义产品为什么存在、不能承诺什么 |
| 改整体系统拆分 | `nbti-system-architecture.md` | 这里定义内容包、评分、报告、前端和治理的关系 |
| 改 demo 必须满足的流程 | `nbti/10-workspaces/orchestrator/real-demo-spec.md` | 这是当前真实 demo 的冻结规格 |
| 改题目、人物、文案素材 | `nbti/30-series-packs/thinkers-poc/series-pack.json` | 当前 demo 的唯一内容入口 |
| 改答题页面 | `nbti/10-workspaces/frontend/demo-app/src/components/QuizPage.jsx` | 展示题目和处理下一题/生成报告 |
| 改答题状态规则 | `nbti/10-workspaces/frontend/demo-app/src/state/quizState.js` | 管理当前题、答案和漏答提示 |
| 改评分规则 | `nbti/10-workspaces/scoring-system/src/scoring.js` | 负责答案到结果的计算 |
| 改报告模块内容结构 | `nbti/10-workspaces/report-system/src/report.js` | 负责生成报告 payload |
| 改报告页面显示 | `nbti/10-workspaces/frontend/demo-app/src/components/ReportModules.jsx` | 负责把报告 payload 展示成页面 |
| 改事件记录 | `nbti/10-workspaces/frontend/demo-app/src/runtime/eventStore.js` | 负责记录 demo 行为 |
| 改推荐表单规则 | `nbti/10-workspaces/frontend/demo-app/src/runtime/recommendationStore.js` | 负责字段必填、长度和本地记录 |
| 判断能否发布 | `nbti/00-governance/status/real-demo-release-gate-2026-05-21.md` | 这里记录当前门禁结论和风险 |

## 新手阅读路线

建议按这个顺序读，不要一上来钻进所有源码：

1. `README.md`
   - 先知道 NBTI 和 SBTI 的关系。

2. `nbti-core-concept.md`
   - 理解产品想解决什么问题，以及为什么是“思想家思维匹配”。

3. `nbti/10-workspaces/orchestrator/real-demo-spec.md`
   - 理解当前 demo 的目标、非目标和必须跑通的流程。

4. `nbti/30-series-packs/thinkers-poc/series-pack.json`
   - 粗看结构即可，不需要一行行读。重点看 `questions`、`people`、`personCards`、`reportCopyMap`。

5. `nbti/10-workspaces/frontend/demo-app/src/runtime/seriesRuntime.js`（待实现）
   - 看前端如何把内容包、评分和报告串起来。

6. `nbti/10-workspaces/frontend/demo-app/src/App.jsx`（待实现）
   - 看页面状态如何从 `home` 走到 `quiz` 再走到 `report`。

7. 最后再按兴趣看：
   - 想懂算法：看 `scoring-system/src/scoring.js`。
   - 想懂报告：看 `report-system/src/report.js`。
   - 想懂页面：看 `frontend/demo-app/src/components/`（待实现）。

## 钻研菜单

```text
项目地图
  -> 用户主流程
      -> 内容包结构
          -> 评分系统
              -> 报告系统
                  -> 前端页面渲染
                      -> QA / 发布门禁
```

如果继续深入，最有价值的三个问题是：

1. `SeriesPack` 为什么要作为唯一内容入口？
2. `scoreAnswers` 如何把 8 个选项转换成主匹配和相邻结果？
3. `generateReportPayload` 为什么要用结构化素材，而不是实时生成整篇报告？
