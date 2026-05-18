# NBti Project Workspace

更新时间：2026-05-17

这是 NBti 的项目治理与多 agent 协作工作区。这里不存放 SBTI 参考仓代码，也不直接代表最终应用源码；它用于承载项目宪法、架构、契约、工作区规范、状态台账和系列内容包。

## 目录

- `00-governance/`：项目宪法、agent 工作规范、状态台账、ADR、模板、发布门禁。
- `10-workspaces/`：各 agent 工作区，每个工作区有自己的职责、输入、输出和边界。
- `20-contracts/`：跨系统共享契约，例如系列内容包、评分输出、推荐系列字段。
- `30-series-packs/`：系列内容包草稿，首发为思想家系列。
- `40-references/`：外部参考、SBTI 借鉴点、VisionTree 资料索引。

## 当前阶段

状态：`IDEA -> DRAFT`

当前目标：
- 建立 NBti 的多 agent 协作 harness。
- 保持项目事实、架构、任务进度和接口契约对所有子系统可见。
- 为后续思想家系列、问题设计、报告设计和首版开发做准备。

## 单一事实源

优先读取顺序：

1. `../nbti-core-concept.md`
2. `../nbti-system-architecture.md`
3. `00-governance/PROJECT_CHARTER.md`
4. `00-governance/AGENT_WORKING_RULES.md`
5. `00-governance/status/project-status.md`
6. 各自工作区 `README.md`

如果文件之间冲突，以更新日期更晚且由总控 agent 标记为当前有效的文档为准。

