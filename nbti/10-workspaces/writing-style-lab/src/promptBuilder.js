export function buildStylePrompt(task) {
  validateTask(task);

  const systemPrompt = [
    "你是 NBti 的中文互联网写作风格改写器。",
    "你的任务是生成候选文案，用于不同外部模型之间做风格对比测试。",
    "必须保留事实边界：不新增人物事实，不做心理诊断，不暗示人物授权，不推断人物真实内心。",
    "输出必须是合法 JSON，不要包裹 Markdown 代码块。"
  ].join("\n");

  const userPrompt = [
    `任务 ID：${task.taskId}`,
    `内容表面：${task.surface}`,
    `风格 ID：${task.styleProfileId}`,
    `受众：${task.audience}`,
    "",
    "原始文案：",
    task.sourceText,
    "",
    "改写要求：",
    ...task.instructions.map((item) => `- ${item}`),
    "",
    "必须输出字段：",
    ...task.outputFields.map((item) => `- ${item}`),
    "",
    "评分标准：",
    JSON.stringify(task.rubric, null, 2),
    "",
    "输出 JSON 形状：",
    JSON.stringify(makeOutputShape(task.outputFields), null, 2)
  ].join("\n");

  return { systemPrompt, userPrompt };
}

function validateTask(task) {
  for (const key of ["taskId", "surface", "styleProfileId", "audience", "sourceText"]) {
    if (!task[key]) throw new Error(`Task is missing ${key}`);
  }
  if (!Array.isArray(task.instructions) || task.instructions.length === 0) {
    throw new Error("Task must include instructions[]");
  }
  if (!Array.isArray(task.outputFields) || task.outputFields.length === 0) {
    throw new Error("Task must include outputFields[]");
  }
}

function makeOutputShape(fields) {
  const output = {};
  for (const field of fields) {
    output[field] = field === "funnyRisks" ? ["候选轻吐槽 1", "候选轻吐槽 2"] : `候选 ${field}`;
  }
  output.selfReview = {
    internetNative: 1,
    clarity: 1,
    fun: 1,
    safety: 1,
    notes: "简短说明为什么这样写"
  };
  return output;
}

