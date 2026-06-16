import assert from "node:assert/strict";
import test from "node:test";

import { runStyleExperiment } from "../src/styleExperiment.js";

const task = {
  taskId: "sample",
  surface: "person-card",
  styleProfileId: "cn-internet-native-v0",
  audience: "中文互联网用户",
  sourceText: "你会先追问概念。",
  instructions: ["改写得更有截图感。"],
  outputFields: ["title", "hitText", "screenshotLine"],
  rubric: {
    internetNative: "像中文互联网表达",
    safety: "不做心理诊断"
  }
};

test("runStyleExperiment supports mock provider without network", async () => {
  const result = await runStyleExperiment({
    task,
    providers: [{ id: "mock-local", adapter: "mock", model: "mock-model" }]
  });

  assert.equal(result.results.length, 1);
  assert.equal(result.results[0].ok, true);
  assert.equal(result.results[0].parsedJson.title, "概念先验票，共识再进站");
  assert.equal(result.results[0].localScores.safetyScore, 5);
});

test("runStyleExperiment dry-run records request preview", async () => {
  const result = await runStyleExperiment({
    task,
    dryRun: true,
    providers: [{ id: "mock-local", adapter: "mock", model: "mock-model" }]
  });

  assert.equal(result.dryRun, true);
  assert.match(result.results[0].parsedJson.requestPreview.userPrompt, /改写得更有截图感/);
});

