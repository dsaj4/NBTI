import assert from "node:assert/strict";
import test from "node:test";

import { normalizeProvider, resolveApiKey, selectProviders } from "../src/providerConfig.js";

test("selectProviders returns normalized providers in requested order from config order", () => {
  const config = {
    providers: [
      { id: "a", adapter: "mock", model: "m-a" },
      { id: "b", adapter: "openai-chat", baseUrl: "https://example.com/v1/", path: "chat/completions", apiKeyEnv: "B_KEY", model: "m-b" }
    ]
  };

  const providers = selectProviders(config, ["b", "a"]);

  assert.deepEqual(providers.map((provider) => provider.id), ["a", "b"]);
  assert.equal(providers[1].baseUrl, "https://example.com/v1");
  assert.equal(providers[1].path, "/chat/completions");
});

test("normalizeProvider rejects incomplete openai-chat configs", () => {
  assert.throws(
    () => normalizeProvider({ id: "bad", adapter: "openai-chat", model: "x" }),
    /missing baseUrl/
  );
});

test("resolveApiKey reads configured env name", () => {
  const provider = normalizeProvider({
    id: "deepseek",
    adapter: "openai-chat",
    baseUrl: "https://api.deepseek.com",
    path: "/chat/completions",
    apiKeyEnv: "DEEPSEEK_API_KEY",
    model: "deepseek-chat"
  });

  assert.equal(resolveApiKey(provider, { DEEPSEEK_API_KEY: "sk-test" }), "sk-test");
});

