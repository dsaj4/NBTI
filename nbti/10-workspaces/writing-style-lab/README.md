# Writing Style Lab

更新时间：2026-05-21  
状态：DRAFT

## Purpose

`writing-style-lab` 用来把 NBti 的题目文案、人物卡文案和中文互联网风格改写任务接入外部大模型 API，方便同一份写作任务在不同模型之间做横向对比。

它不替代 `quiz-design/question-writing-scaffold` 或 `thinker-content/card-copy-scaffold`；它是外部模型实验层：

```text
writing scaffold / copy scaffold
  -> StyleExperimentTask
  -> ProviderAdapter
  -> external LLM API
  -> comparable outputs
  -> review / rubric scoring
```

## Supported Provider Shape

首版默认支持 OpenAI-compatible Chat Completions API。常见可接入对象：

- OpenAI
- DeepSeek
- Kimi / Moonshot
- Qwen / 阿里云百炼 DashScope 兼容接口
- 其他兼容 `/chat/completions` 的网关

## Files

- `config/providers.example.json`：provider 配置样例，不存真实 API key。
- `config/sample-task.json`：可直接 dry-run 的样例写作任务。
- `src/providerConfig.js`：读取、校验和解析 provider 配置。
- `src/apiClient.js`：统一外部 API 请求、响应解析和错误处理。
- `src/styleExperiment.js`：把写作任务转换成可比较的多模型实验结果。
- `src/styleScorer.js`：本地轻量评分，用于快速筛选输出。
- `src/cli.js`：命令行入口。
- `test/*.test.js`：不访问外网的 mock 测试。

## Provider Config

复制配置样例后填入自己的模型信息：

```powershell
Copy-Item config\providers.example.json config\providers.local.json
$env:OPENAI_API_KEY="sk-..."
$env:DEEPSEEK_API_KEY="sk-..."
$env:MOONSHOT_API_KEY="sk-..."
$env:DASHSCOPE_API_KEY="sk-..."
```

配置只写环境变量名，不写密钥：

```json
{
  "id": "deepseek-v3",
  "adapter": "openai-chat",
  "baseUrl": "https://api.deepseek.com",
  "path": "/chat/completions",
  "apiKeyEnv": "DEEPSEEK_API_KEY",
  "model": "deepseek-chat"
}
```

## Run

Dry run 只生成请求体，不访问外网：

```powershell
npm.cmd run dry-run
```

真实调用：

```powershell
npm.cmd run run -- --providers deepseek-v3,kimi-k2,qwen-plus --task config/sample-task.json --provider-config config/providers.local.json --out runs/style-test.json
```

## Task Contract

一个任务至少包含：

- `taskId`
- `surface`: `quiz-question`、`person-card`、`share-copy`、`article-rewrite`
- `styleProfileId`
- `audience`
- `sourceText`
- `instructions`
- `outputFields`
- `rubric`

外部模型必须输出 JSON。CLI 会把每个 provider 的输出标准化为：

```ts
type StyleExperimentResult = {
  taskId: string;
  providerId: string;
  model: string;
  ok: boolean;
  outputText: string;
  parsedJson?: unknown;
  localScores: {
    internetNativeScore: number;
    clarityScore: number;
    safetyScore: number;
    screenshotLineCount: number;
  };
  error?: string;
};
```

## Copy Safety

- 不把外部模型输出直接写回权威题库或人物卡。
- 不允许 provider 输出新增人物事实、未授权引用或心理诊断。
- 所有候选文案进入正式内容前，仍需回到对应 scaffold 的 rubric 和 QA/Safety。
- 实验结果默认写入 `runs/`，该目录可作为本地临时产物，不作为发布权威源。

