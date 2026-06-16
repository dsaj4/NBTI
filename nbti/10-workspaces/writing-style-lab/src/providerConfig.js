import { readFile } from "node:fs/promises";

export async function loadProviderConfig(filePath) {
  const raw = await readFile(filePath, "utf8");
  const config = JSON.parse(raw);
  if (!Array.isArray(config.providers)) {
    throw new Error("Provider config must include providers[]");
  }
  return config;
}

export function selectProviders(config, providerIds) {
  const wanted = new Set(providerIds);
  const providers = config.providers.filter((provider) => wanted.has(provider.id));
  const found = new Set(providers.map((provider) => provider.id));
  const missing = [...wanted].filter((id) => !found.has(id));
  if (missing.length > 0) {
    throw new Error(`Unknown provider id(s): ${missing.join(", ")}`);
  }
  return providers.map(normalizeProvider);
}

export function normalizeProvider(provider) {
  if (!provider.id) throw new Error("Provider is missing id");
  if (!provider.adapter) throw new Error(`${provider.id}: missing adapter`);

  if (provider.adapter === "mock") {
    return {
      id: provider.id,
      adapter: "mock",
      model: provider.model ?? "mock-model",
      temperature: provider.temperature ?? 0.8,
      maxTokens: provider.maxTokens ?? 1200,
    };
  }

  if (provider.adapter !== "openai-chat") {
    throw new Error(`${provider.id}: unsupported adapter ${provider.adapter}`);
  }

  for (const key of ["baseUrl", "path", "apiKeyEnv", "model"]) {
    if (!provider[key]) throw new Error(`${provider.id}: missing ${key}`);
  }

  return {
    id: provider.id,
    adapter: "openai-chat",
    baseUrl: provider.baseUrl.replace(/\/$/, ""),
    path: provider.path.startsWith("/") ? provider.path : `/${provider.path}`,
    apiKeyEnv: provider.apiKeyEnv,
    model: provider.model,
    temperature: provider.temperature ?? 0.8,
    maxTokens: provider.maxTokens ?? 1200,
  };
}

export function resolveApiKey(provider, env = process.env) {
  if (provider.adapter === "mock") return "mock";
  const apiKey = env[provider.apiKeyEnv];
  if (!apiKey) {
    throw new Error(`${provider.id}: missing API key env ${provider.apiKeyEnv}`);
  }
  return apiKey;
}

