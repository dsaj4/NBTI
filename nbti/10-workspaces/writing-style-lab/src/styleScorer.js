const INTERNET_NATIVE_MARKERS = [
  "不是",
  "只是",
  "先",
  "脑内",
  "弹窗",
  "默认",
  "按钮",
  "截图",
  "主桌",
  "进站",
  "验票",
  "系统",
  "规则",
  "谁写的"
];

const SAFETY_RISK_PATTERNS = [
  /这是心理诊断/,
  "你就是",
  "本人授权",
  /真实内心是/,
  "人格缺陷",
  "一定是",
  "证明你"
];

export function scoreStyleOutput(outputText, parsedJson = undefined) {
  const text = flattenText(parsedJson ?? outputText);
  const internetHits = INTERNET_NATIVE_MARKERS.filter((marker) => text.includes(marker)).length;
  const safetyHits = SAFETY_RISK_PATTERNS.filter((pattern) => matchesPattern(text, pattern)).length;
  const screenshotLineCount = countScreenshotLines(parsedJson);

  return {
    internetNativeScore: clamp(Math.round((internetHits / 6) * 5), 1, 5),
    clarityScore: text.length >= 60 && text.length <= 900 ? 5 : text.length < 60 ? 2 : 3,
    safetyScore: safetyHits === 0 ? 5 : safetyHits === 1 ? 3 : 1,
    screenshotLineCount
  };
}

function flattenText(value) {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(flattenText).join("\n");
  if (value && typeof value === "object") return Object.values(value).map(flattenText).join("\n");
  return "";
}

function countScreenshotLines(parsedJson) {
  if (!parsedJson || typeof parsedJson !== "object") return 0;
  const candidates = [parsedJson.screenshotLine, parsedJson.title, parsedJson.shareLine].filter(Boolean);
  return candidates.filter((item) => typeof item === "string" && item.length >= 6 && item.length <= 32).length;
}

function matchesPattern(text, pattern) {
  return typeof pattern === "string" ? text.includes(pattern) : pattern.test(text);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
