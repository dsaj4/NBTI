import { resolveApiKey } from "./providerConfig.js";

export async function callProvider(provider, prompt, options = {}) {
  if (provider.adapter === "mock") {
    return mockProviderResponse(provider, prompt);
  }

  if (provider.adapter !== "openai-chat") {
    throw new Error(`${provider.id}: unsupported adapter ${provider.adapter}`);
  }

  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  if (!fetchImpl) throw new Error("No fetch implementation available");

  const apiKey = resolveApiKey(provider, options.env ?? process.env);
  const requestBody = buildChatCompletionBody(provider, prompt);
  const response = await fetchImpl(`${provider.baseUrl}${provider.path}`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(requestBody)
  });

  const rawText = await response.text();
  if (!response.ok) {
    throw new Error(`${provider.id}: API ${response.status} ${response.statusText}: ${rawText.slice(0, 800)}`);
  }

  const rawJson = parseJson(rawText, `${provider.id}: invalid JSON response`);
  return {
    providerId: provider.id,
    model: provider.model,
    requestBody,
    rawJson,
    outputText: extractOpenAiChatText(rawJson)
  };
}

export function buildChatCompletionBody(provider, prompt) {
  return {
    model: provider.model,
    temperature: provider.temperature,
    max_tokens: provider.maxTokens,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: prompt.systemPrompt },
      { role: "user", content: prompt.userPrompt }
    ]
  };
}

export function extractOpenAiChatText(rawJson) {
  const content = rawJson?.choices?.[0]?.message?.content;
  if (typeof content === "string" && content.trim()) return content.trim();

  const text = rawJson?.choices?.[0]?.text;
  if (typeof text === "string" && text.trim()) return text.trim();

  const outputText = rawJson?.output_text;
  if (typeof outputText === "string" && outputText.trim()) return outputText.trim();

  throw new Error("Unable to extract text from provider response");
}

export function parseJson(text, message = "Invalid JSON") {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`${message}: ${error.message}`);
  }
}

function mockProviderResponse(provider, prompt) {
  const output = {
    title: "概念先验票，共识再进站",
    hitText: "你不是非要抬杠，你只是看不得一个没说清的词直接坐上主桌。别人说“差不多就行”，你脑内已经开始查票：差不多是哪部分，行又是怎么行？",
    screenshotLine: "关键词先验票，共识再进站。",
    funnyRisks: [
      "别人只是点杯奶茶，你已经在追问“随便”的定义。",
      "轻松局很容易被你开成概念安检。"
    ],
    safetyNote: "这是公开思维模型匹配，不是心理诊断，也不代表人物授权或真实内心。",
    selfReview: {
      internetNative: 4,
      clarity: 5,
      fun: 4,
      safety: 5,
      notes: "保留思维动作，用轻吐槽增强截图感。"
    }
  };

  return {
    providerId: provider.id,
    model: provider.model,
    requestBody: {
      model: provider.model,
      messages: [
        { role: "system", content: prompt.systemPrompt },
        { role: "user", content: prompt.userPrompt }
      ]
    },
    rawJson: { mock: true, output },
    outputText: JSON.stringify(output)
  };
}

