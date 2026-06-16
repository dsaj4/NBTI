import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { loadProviderConfig, selectProviders } from "./providerConfig.js";
import { runStyleExperiment } from "./styleExperiment.js";

const args = parseArgs(process.argv.slice(2));
const providerConfigPath = args.providerConfig ?? "config/providers.example.json";
const taskPath = args.task ?? "config/sample-task.json";
const providerIds = (args.providers ?? "mock-local").split(",").map((item) => item.trim()).filter(Boolean);
const outPath = args.out ?? `runs/style-experiment-${Date.now()}.json`;
const dryRun = Boolean(args.dryRun);

const [providerConfig, task] = await Promise.all([
  loadProviderConfig(providerConfigPath),
  readJson(taskPath)
]);
const providers = selectProviders(providerConfig, providerIds);
const result = await runStyleExperiment({ task, providers, dryRun });

await mkdir(path.dirname(outPath), { recursive: true });
await writeFile(outPath, `${JSON.stringify(result, null, 2)}\n`, "utf8");

console.log(`Writing style experiment completed: ${outPath}`);
console.log(`Providers: ${providers.map((provider) => provider.id).join(", ")}`);
console.log(`Dry run: ${dryRun ? "yes" : "no"}`);

function parseArgs(items) {
  const parsed = {};
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    if (item === "--dry-run") {
      parsed.dryRun = true;
      continue;
    }
    if (!item.startsWith("--")) continue;
    const key = item.slice(2).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    parsed[key] = items[index + 1];
    index += 1;
  }
  return parsed;
}

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

