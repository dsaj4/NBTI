import assert from "node:assert/strict";
import test from "node:test";

import { buildChatCompletionBody, callProvider, extractOpenAiChatText } from "../src/apiClient.js";

const provider = {
  id: "test-provider",
  adapter: "openai-chat",
  baseUrl: "https://api.example.com/v1",
  path: "/chat/completions",
  apiKeyEnv: "TEST_API_KEY",
  model: "test-model",
  temperature: 0.7,
  maxTokens: 500
};

const prompt = {
  systemPrompt: "system",
  userPrompt: "user"
};

test("buildChatCompletionBody creates JSON-mode chat request", () => {
  const body = buildChatCompletionBody(provider, prompt);

  assert.equal(body.model, "test-model");
  assert.equal(body.response_format.type, "json_object");
  assert.equal(body.messages[0].role, "system");
  assert.equal(body.messages[1].content, "user");
});

test("callProvider posts to OpenAI-compatible endpoint and extracts text", async () => {
  const fetchImpl = async (url, request) => {
    assert.equal(url, "https://api.example.com/v1/chat/completions");
    assert.equal(request.headers.Authorization, "Bearer sk-test");
    const body = JSON.parse(request.body);
    assert.equal(body.model, "test-model");

    return {
      ok: true,
      status: 200,
      statusText: "OK",
      text: async () => JSON.stringify({
        choices: [
          {
            message: {
              content: "{\"title\":\"测试标题\"}"
            }
          }
        ]
      })
    };
  };

  const result = await callProvider(provider, prompt, {
    fetchImpl,
    env: { TEST_API_KEY: "sk-test" }
  });

  assert.equal(result.outputText, "{\"title\":\"测试标题\"}");
});

test("extractOpenAiChatText rejects unknown response shape", () => {
  assert.throws(() => extractOpenAiChatText({ choices: [] }), /Unable to extract/);
});

