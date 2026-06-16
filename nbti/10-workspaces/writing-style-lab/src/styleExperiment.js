import { callProvider, parseJson } from "./apiClient.js";
import { buildStylePrompt } from "./promptBuilder.js";
import { scoreStyleOutput } from "./styleScorer.js";

export async function runStyleExperiment({ task, providers, fetchImpl, env, dryRun = false }) {
  const prompt = buildStylePrompt(task);
  const results = [];

  for (const provider of providers) {
    if (dryRun) {
      results.push(makeDryRunResult(task, provider, prompt));
      continue;
    }

    try {
      const response = await callProvider(provider, prompt, { fetchImpl, env });
      const parsedJson = safeParseModelJson(response.outputText);
      results.push({
        taskId: task.taskId,
        providerId: provider.id,
        model: provider.model,
        ok: true,
        outputText: response.outputText,
        parsedJson,
        localScores: scoreStyleOutput(response.outputText, parsedJson)
      });
    } catch (error) {
      results.push({
        taskId: task.taskId,
        providerId: provider.id,
        model: provider.model,
        ok: false,
        outputText: "",
        localScores: scoreStyleOutput(""),
        error: error.message
      });
    }
  }

  return {
    taskId: task.taskId,
    createdAt: new Date().toISOString(),
    dryRun,
    results
  };
}

function makeDryRunResult(task, provider, prompt) {
  return {
    taskId: task.taskId,
    providerId: provider.id,
    model: provider.model,
    ok: true,
    outputText: "",
    parsedJson: {
      requestPreview: {
        providerId: provider.id,
        adapter: provider.adapter,
        model: provider.model,
        systemPrompt: prompt.systemPrompt,
        userPrompt: prompt.userPrompt
      }
    },
    localScores: scoreStyleOutput("")
  };
}

function safeParseModelJson(text) {
  try {
    return parseJson(text);
  } catch {
    return undefined;
  }
}

