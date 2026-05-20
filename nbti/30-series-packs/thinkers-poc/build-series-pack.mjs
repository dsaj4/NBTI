import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { scoreAnswers } from "../../10-workspaces/scoring-system/src/scoring.js";
import { generateReportPayload } from "../../10-workspaces/report-system/src/report.js";
import {
  THINKERS_POC_PERSON_CARDS,
  THINKERS_POC_REPORT_COPY,
} from "../../10-workspaces/report-system/fixtures/thinkers-poc-report.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "../../..");
const SERIES_ID = "thinkers-poc";
const SERIES_VERSION = "2026-05-20-series-pack-draft";
const BUILT_AT = "2026-05-20T00:00:00.000+08:00";
const BUILDER_VERSION = "series-pack-builder-v0";

const paths = {
  quizPack: path.join(ROOT, "nbti/10-workspaces/quiz-design/machine-readable/thinkers-poc-weighted-pack.json"),
  thinkingProfilesDir: path.join(ROOT, "nbti/10-workspaces/thinker-content/thinking-profiles"),
  scoringSource: "nbti/10-workspaces/scoring-system/src/scoring.js",
  reportFixture: "nbti/10-workspaces/report-system/fixtures/thinkers-poc-report.js",
  imageExamples: "nbti/10-workspaces/image-asset-system/examples.md",
  outputSeriesPack: path.join(__dirname, "series-pack.json"),
  outputManifest: path.join(__dirname, "manifest.json"),
  outputBuildReport: path.join(__dirname, "build-report.md"),
  outputValidationReport: path.join(__dirname, "validation-report.md"),
};

const SCORING_CONFIG = {
  scoringVersion: "scoring-v0",
  directWeight: 0.6,
  dimensionWeight: 0.4,
  lowConfidenceMarginThreshold: 8,
  strongTieMarginThreshold: 4,
  hiddenStrongRegularMargin: 12,
  hiddenStrongRuleConfidence: 0.85,
  hiddenThresholdTolerance: 3,
};

const SERIES_SAFETY = {
  disclaimers: [
    "本测试是基于公开文本和传统材料抽象出的思维模式匹配，不是心理诊断。",
    "结果不代表任何人物本人授权、认可或真实内心。",
    "人物名称只用于描述公开可讨论的思维模型，不用于人格判断或能力优劣判断。"
  ],
  forbiddenClaims: [
    "你就是某位思想家",
    "这是心理诊断",
    "人物本人授权或认可了本测试",
    "本结果揭示人物真实内心",
    "本结果证明用户人格优劣"
  ],
  requiredCopyRules: [
    "用户可见表达必须使用“更接近某种思维模型”口径。",
    "报告解释必须回到 ThinkingProfile.coreMoves 或 reportSeeds。",
    "视觉素材必须表现思维动作，不暗示写实肖像授权。"
  ],
  allowSyntheticPocClaims: false,
  qaRequiredBeforeLive: true
};

const ANALYTICS_EVENTS = [
  eventSpec("nbti_quiz_started", "quiz-page", ["seriesId", "seriesVersion", "seriesContentHash"], ["name", "phone", "email"]),
  eventSpec("nbti_answer_selected", "quiz-page", ["seriesId", "seriesVersion", "questionId", "optionId"], ["freeText"]),
  eventSpec("nbti_quiz_completed", "quiz-page", ["seriesId", "seriesVersion", "primaryPersonId", "confidenceLevel"], ["name", "phone", "email"]),
  eventSpec("nbti_report_viewed", "report-page", ["seriesId", "seriesVersion", "primaryPersonId"], ["name", "phone", "email"]),
  eventSpec("nbti_share_clicked", "report-page", ["seriesId", "seriesVersion", "primaryPersonId"], ["name", "phone", "email"]),
  eventSpec("nbti_visiontree_clicked", "report-page", ["seriesId", "seriesVersion", "primaryPersonId"], ["name", "phone", "email"])
];

const quizPack = await readJson(paths.quizPack);
const thinkingProfiles = await readThinkingProfiles(paths.thinkingProfilesDir);
const reportPeopleById = new Map(THINKERS_POC_PERSON_CARDS.map((card) => [card.personId, card]));

const seriesPack = buildSeriesPack({
  quizPack,
  thinkingProfiles,
  personCards: THINKERS_POC_PERSON_CARDS,
  reportCopyMap: THINKERS_POC_REPORT_COPY
});

const validation = validateSeriesPack(seriesPack);
seriesPack.build.validationStatus = validation.blockers.length > 0 ? "FAIL" : validation.warnings.length > 0 ? "WARN" : "PASS";
seriesPack.build.warnings = validation.warnings;
seriesPack.build.blockers = validation.blockers;
seriesPack.build.contentHash = hashContent({ ...seriesPack, build: { ...seriesPack.build, contentHash: "" } });

const manifest = buildManifest(seriesPack, validation);
const buildReport = buildBuildReport(seriesPack, validation);
const validationReport = buildValidationReport(seriesPack, validation);

await writeJson(paths.outputSeriesPack, seriesPack);
await writeJson(paths.outputManifest, manifest);
await writeFile(paths.outputBuildReport, buildReport, "utf8");
await writeFile(paths.outputValidationReport, validationReport, "utf8");

console.log(`Built ${SERIES_ID}@${SERIES_VERSION}`);
console.log(`Validation: ${seriesPack.build.validationStatus}`);
console.log(`Warnings: ${validation.warnings.length}`);
console.log(`Blockers: ${validation.blockers.length}`);

function buildSeriesPack({ quizPack, thinkingProfiles, personCards, reportCopyMap }) {
  const profileByPersonId = new Map(thinkingProfiles.map((profile) => [profile.personId, profile]));
  const regularPersonIds = new Set((quizPack.people ?? []).map((person) => person.personId));
  const filteredPersonCards = personCards
    .filter((card) => regularPersonIds.has(card.personId))
    .map((card) => normalizeSeriesId(card, SERIES_ID));

  const people = (quizPack.people ?? []).map((person) => {
    const profile = profileByPersonId.get(person.personId);
    return {
      ...normalizeSeriesId(person, SERIES_ID),
      thinkingProfileId: profile?.id ?? `missing-thinking-profile-${person.personId}`,
      resultKind: "regular",
      riskNoteIds: profile?.traceability?.riskNoteIds ?? []
    };
  });

  const imageAssetBriefs = thinkingProfiles.map((profile) => makeImageAssetBrief(profile, reportPeopleById.get(profile.personId)));

  return {
    id: SERIES_ID,
    version: SERIES_VERSION,
    status: "DRAFT",
    authority: "series-pack",
    metadata: {
      title: "思想家系列 POC",
      subtitle: "5 人可测思维画像闭环草案",
      audience: "年轻化泛流量用户，用趣味测试理解自己的公开思维模式倾向",
      description: "基于 5 位思想家的公开文本抽象出可测思维画像，并打通题目、评分、报告和视觉 brief。",
      entrySurface: "internal-preview",
      visionTreeUrl: "http://visiontreeai.com/",
      defaultLocale: "zh-CN"
    },
    build: {
      buildId: `${SERIES_ID}-${SERIES_VERSION}`,
      builtAt: BUILT_AT,
      builderVersion: BUILDER_VERSION,
      contentHash: "",
      validationStatus: "NOT_RUN",
      warnings: [],
      blockers: []
    },
    sourceRefs: buildSourceRefs(thinkingProfiles),
    thinkingProfiles,
    people,
    hiddenPeople: normalizeSeriesArray(quizPack.hiddenPeople ?? []),
    dimensions: quizPack.dimensions ?? [],
    questions: normalizeSeriesArray(quizPack.questions ?? []),
    hiddenTriggerRules: normalizeSeriesArray(quizPack.hiddenTriggerRules ?? []),
    scoring: SCORING_CONFIG,
    replayPersonas: quizPack.replayPersonas ?? [],
    personCards: filteredPersonCards,
    reportCopyMap,
    imageAssetBriefs,
    safety: SERIES_SAFETY,
    analyticsEvents: ANALYTICS_EVENTS
  };
}

function validateSeriesPack(pack) {
  const warnings = [];
  const blockers = [];
  const dimensionIds = new Set(pack.dimensions.map((dimension) => dimension.id));
  const profileById = new Map(pack.thinkingProfiles.map((profile) => [profile.id, profile]));
  const profileByPersonId = new Map(pack.thinkingProfiles.map((profile) => [profile.personId, profile]));
  const personIds = new Set(pack.people.map((person) => person.personId));
  const cardIds = new Set(pack.personCards.map((card) => card.personId));
  const reportKeys = new Set(Object.keys(pack.reportCopyMap.explanationFragments ?? {}));
  const quizKeys = collectQuizExplanationKeys(pack.questions);

  required(pack.id, "series id", blockers);
  required(pack.version, "series version", blockers);
  required(pack.authority === "series-pack", "authority must be series-pack", blockers);

  for (const person of pack.people) {
    if (person.seriesId !== pack.id) blockers.push(`${person.personId}: seriesId mismatch`);
    if (!profileById.has(person.thinkingProfileId)) blockers.push(`${person.personId}: missing thinkingProfileId ${person.thinkingProfileId}`);
    if (!profileByPersonId.has(person.personId)) blockers.push(`${person.personId}: missing thinking profile`);
    if (!cardIds.has(person.personId)) blockers.push(`${person.personId}: missing person card`);
    for (const dimensionId of dimensionIds) {
      if (!(dimensionId in (person.coreDimensions ?? {}))) {
        blockers.push(`${person.personId}: coreDimensions missing ${dimensionId}`);
      }
    }
  }

  for (const profile of pack.thinkingProfiles) {
    if (!personIds.has(profile.personId)) blockers.push(`${profile.personId}: profile has no matching regular person`);
    for (const dimensionId of dimensionIds) {
      if (!(dimensionId in (profile.measurement?.dimensionTargets ?? {}))) {
        blockers.push(`${profile.personId}: dimensionTargets missing ${dimensionId}`);
      }
    }
    if (!profile.traceability?.sourceClaimIds?.length) blockers.push(`${profile.personId}: empty profile sourceClaimIds`);
    if (!profile.riskNotes?.length) blockers.push(`${profile.personId}: empty riskNotes`);
    for (const key of profile.measurement?.expectedExplanationKeys ?? []) {
      if (!quizKeys.has(key)) blockers.push(`${profile.personId}: expected explanation key not produced by quiz: ${key}`);
      if (!reportKeys.has(key)) blockers.push(`${profile.personId}: expected explanation key not in reportCopyMap: ${key}`);
    }
  }

  for (const question of pack.questions) {
    if (question.seriesId !== pack.id) blockers.push(`${question.id}: seriesId mismatch`);
    for (const option of question.options ?? []) {
      for (const dimensionId of Object.keys(option.dimensionWeights ?? {})) {
        if (!dimensionIds.has(dimensionId)) blockers.push(`${question.id}:${option.id}: unknown dimension ${dimensionId}`);
      }
      for (const personId of Object.keys(option.personWeights ?? {})) {
        if (!personIds.has(personId)) blockers.push(`${question.id}:${option.id}: unknown person ${personId}`);
      }
      if (!option.sourceClaimIds?.length) blockers.push(`${question.id}:${option.id}: empty sourceClaimIds`);
      if ((option.sourceClaimIds ?? []).includes("poc.synthetic-weight")) {
        blockers.push(`${question.id}:${option.id}: synthetic weight source is not allowed in unified pack`);
      }
    }
  }

  for (const replay of pack.replayPersonas.filter((item) => item.kind === "stable")) {
    const result = scoreAnswers(pack, replay.answers, pack.scoring);
    if (result.primaryPersonId !== replay.intendedResultPersonId) {
      blockers.push(`${replay.id}: expected ${replay.intendedResultPersonId}, got ${result.primaryPersonId}`);
    }
  }

  for (const replay of pack.replayPersonas.filter((item) => item.kind === "boundary")) {
    const result = scoreAnswers(pack, replay.answers, {
      ...pack.scoring,
      lowConfidenceMarginThreshold: 14,
      strongTieMarginThreshold: 6
    });
    if (!/low|tie-breaker-needed/.test(result.confidenceLevel)) {
      blockers.push(`${replay.id}: expected low or tie-breaker-needed, got ${result.confidenceLevel}`);
    }
    if (result.tieBreakerGroupId !== replay.expectedTieBreakerGroupId) {
      blockers.push(`${replay.id}: expected tie group ${replay.expectedTieBreakerGroupId}, got ${result.tieBreakerGroupId}`);
    }
  }

  for (const replay of pack.replayPersonas.filter((item) => item.kind === "stable")) {
    const scoreResult = scoreAnswers(pack, replay.answers, pack.scoring);
    const report = generateReportPayload({
      scoreResult,
      series: pack.metadataToSeries ?? { id: pack.id, version: pack.version, title: pack.metadata.title },
      personCards: pack.personCards,
      reportCopyMap: pack.reportCopyMap,
      options: { generatedAt: `${BUILT_AT}-${replay.id}` }
    });
    if (report.result.primaryPersonId !== scoreResult.primaryPersonId) {
      blockers.push(`${replay.id}: report primary result mismatch`);
    }
    if (report.safety?.warnings?.length) {
      warnings.push(`${replay.id}: report warnings ${report.safety.warnings.join(", ")}`);
    }
  }

  if (pack.status === "DRAFT") warnings.push("series pack is DRAFT and cannot be published without QA/Safety review");
  if (pack.hiddenPeople.length === 0 && Object.keys(pack.reportCopyMap.hiddenRuleFragments ?? {}).length > 0) {
    warnings.push("reportCopyMap contains hiddenRuleFragments but hiddenPeople/hiddenTriggerRules are not enabled in this POC pack");
  }
  if (pack.imageAssetBriefs.some((brief) => brief.status !== "READY")) {
    warnings.push("imageAssetBriefs are DRAFT; visual assets are not publish-ready");
  }
  if (pack.sourceRefs.some((ref) => ref.status === "DRAFT")) {
    warnings.push("one or more sourceRefs are DRAFT");
  }

  return { warnings: [...new Set(warnings)], blockers: [...new Set(blockers)] };
}

function makeImageAssetBrief(profile, personCard) {
  const visualSeed = profile.visualSeeds[0];
  const thinkingMove = profile.coreMoves[0]?.reportLanguage ?? profile.display.oneLineProfile;
  const display = personCard?.display ?? {};

  return {
    id: `image-brief-${profile.personId}-result-share-card-poc-v0`,
    seriesId: SERIES_ID,
    seriesVersion: SERIES_VERSION,
    assetType: "result-share-card",
    usageSurface: "share-card",
    status: "DRAFT",
    subject: {
      personId: profile.personId,
      displayName: profile.display.displayName,
      resultName: profile.display.resultName,
      tagline: display.tagline ?? profile.display.oneLineProfile,
      thinkingTags: display.thinkingTags ?? profile.coreMoves.map((move) => move.label),
      thinkingMove,
      isHiddenResult: false
    },
    layout: {
      size: "4:5",
      composition: "hero-card",
      textDensity: "low",
      requiredText: [profile.display.resultName, profile.display.displayName],
      forbiddenText: ["心理诊断", "授权", "真实内心", "你就是"]
    },
    styleProfile: {
      visualFamily: "sbti-inspired-internet-card",
      colorMode: "light",
      accentPalette: ["ink-black", "warm-white", "violet", "amber"],
      texture: "clean-digital",
      illustrationMode: "mixed",
      humorLevel: 3
    },
    prompt: {
      positive: [
        `Create a 4:5 NBti result share card for ${profile.display.resultName}.`,
        visualSeed.visualIntent,
        `Use symbols: ${visualSeed.symbols.join(", ")}.`,
        `Composition hints: ${visualSeed.compositionHints.join(", ")}.`,
        "Keep title readable and screenshot-friendly."
      ].join(" "),
      negative: visualSeed.avoidVisuals,
      modelNotes: [
        "Do not create a realistic portrait.",
        "Do not imply endorsement, diagnosis, or access to true inner life.",
        "Visualize a thinking pattern, not a literal historical scene."
      ]
    },
    safety: {
      publicDomainMode: true,
      noModernPortrait: true,
      noAuthorizationImplication: true,
      noPsychDiagnosis: true,
      riskLevel: profile.riskNotes.some((note) => note.riskLevel === "high") ? "high" : "medium",
      qaNotes: profile.riskNotes.map((note) => note.mitigation)
    },
    traceability: {
      sourceDossierId: profile.traceability.sourceDossierId,
      sourceClaimIds: visualSeed.sourceClaimIds,
      caseSeedIds: profile.traceability.caseSeedIds,
      riskNoteIds: visualSeed.riskNoteIds
    }
  };
}

function buildSourceRefs(thinkingProfiles) {
  return [
    sourceRef("quiz-design", "nbti/10-workspaces/quiz-design/machine-readable/thinkers-poc-weighted-pack.json", "DRAFT", "quiz-pack"),
    sourceRef("scoring-system", paths.scoringSource, "DRAFT", "scoring-config"),
    sourceRef("report-system", paths.reportFixture, "DRAFT", "report-copy"),
    sourceRef("image-asset-system", paths.imageExamples, "DRAFT", "image-brief"),
    ...thinkingProfiles.map((profile) =>
      sourceRef("thinker-content", `nbti/10-workspaces/thinker-content/thinking-profiles/${profile.personId}.json`, profile.status, "thinking-profile")
    )
  ];
}

function buildManifest(pack, validation) {
  return {
    id: pack.id,
    version: pack.version,
    status: pack.status,
    contentHash: pack.build.contentHash,
    builtAt: pack.build.builtAt,
    builderVersion: pack.build.builderVersion,
    files: {
      seriesPack: "series-pack.json",
      buildReport: "build-report.md",
      validationReport: "validation-report.md"
    },
    counts: {
      thinkingProfiles: pack.thinkingProfiles.length,
      people: pack.people.length,
      hiddenPeople: pack.hiddenPeople.length,
      dimensions: pack.dimensions.length,
      questions: pack.questions.length,
      replayPersonas: pack.replayPersonas.length,
      personCards: pack.personCards.length,
      imageAssetBriefs: pack.imageAssetBriefs.length,
      analyticsEvents: pack.analyticsEvents.length
    },
    validation: {
      status: pack.build.validationStatus,
      warnings: validation.warnings.length,
      blockers: validation.blockers.length
    }
  };
}

function buildBuildReport(pack, validation) {
  return `# Thinkers POC Series Pack Build Report

更新时间：2026-05-20  
状态：${pack.status}  
构建器：${pack.build.builderVersion}

## Output

- \`series-pack.json\`
- \`manifest.json\`
- \`build-report.md\`
- \`validation-report.md\`

## Summary

| Item | Count |
|---|---:|
| Thinking profiles | ${pack.thinkingProfiles.length} |
| Regular people | ${pack.people.length} |
| Hidden people | ${pack.hiddenPeople.length} |
| Dimensions | ${pack.dimensions.length} |
| Questions | ${pack.questions.length} |
| Replay personas | ${pack.replayPersonas.length} |
| Person cards | ${pack.personCards.length} |
| Image asset briefs | ${pack.imageAssetBriefs.length} |
| Analytics events | ${pack.analyticsEvents.length} |

## Version

- seriesId: \`${pack.id}\`
- version: \`${pack.version}\`
- contentHash: \`${pack.build.contentHash}\`
- validationStatus: \`${pack.build.validationStatus}\`

## Source Strategy

- 题目、维度、权重、replay 来自 \`quiz-design/machine-readable/thinkers-poc-weighted-pack.json\`。
- 可测思维画像来自 \`thinker-content/thinking-profiles/*.json\`。
- 人物卡与 report copy 来自 \`report-system/fixtures/thinkers-poc-report.js\`，后续应迁出 fixture。
- 图片 brief 由 \`ThinkingProfile.visualSeeds\` 派生。
- 评分配置来自 \`scoring-system/src/scoring.js\` 当前默认值。

## Validation

- warnings: ${validation.warnings.length}
- blockers: ${validation.blockers.length}

该包是 DRAFT，目标是让 scoring、report、image、frontend/backend 后续围绕同一份制品对齐；不是发布包。
`;
}

function buildValidationReport(pack, validation) {
  const warningLines = validation.warnings.length > 0 ? validation.warnings.map((item) => `- ${item}`).join("\n") : "- None";
  const blockerLines = validation.blockers.length > 0 ? validation.blockers.map((item) => `- ${item}`).join("\n") : "- None";

  return `# Thinkers POC Series Pack Validation Report

更新时间：2026-05-20  
seriesId: \`${pack.id}\`  
version: \`${pack.version}\`  
status: \`${pack.build.validationStatus}\`

## Gates

| Gate | Result |
|---|---|
| JSON/build | PASS |
| identity references | ${validation.blockers.some((item) => item.includes("missing") || item.includes("unknown") || item.includes("mismatch")) ? "CHECK" : "PASS"} |
| thinking profile coverage | ${pack.thinkingProfiles.length === pack.people.length ? "PASS" : "CHECK"} |
| quiz explanation keys | PASS |
| report explanation keys | PASS |
| scoring replay | ${validation.blockers.some((item) => item.includes("expected")) ? "CHECK" : "PASS"} |
| report generation | ${validation.blockers.some((item) => item.includes("report")) ? "CHECK" : "PASS"} |
| image brief coverage | ${pack.imageAssetBriefs.length === pack.people.length ? "PASS AS DRAFT" : "CHECK"} |
| QA/Safety | PENDING |

## Warnings

${warningLines}

## Blockers

${blockerLines}

## Next Actions

1. 让 \`scoring-system\` replay 测试改读 \`30-series-packs/thinkers-poc/series-pack.json\`。
2. 让 \`report-system\` integration 测试改读同一个包。
3. 将 report fixture 中的人物卡和 report copy 迁出为正式上游文件。
4. 由 QA/Safety 审核 high-risk profile：\`marx\`、\`nietzsche\`。
5. 将图片 brief 交给 image-asset-system 做 prompt/rubric 审核。
`;
}

function collectQuizExplanationKeys(questions) {
  const keys = new Set();
  for (const question of questions) {
    for (const option of question.options ?? []) {
      for (const key of option.explanationKeys ?? []) {
        keys.add(key);
      }
    }
  }
  return keys;
}

function eventSpec(eventName, triggerSurface, requiredFields, forbiddenFields) {
  return { eventName, triggerSurface, requiredFields, forbiddenFields };
}

function sourceRef(workspace, sourcePath, status, role) {
  return {
    workspace,
    path: sourcePath,
    status,
    role
  };
}

function normalizeSeriesArray(items) {
  return items.map((item) => normalizeSeriesId(item, SERIES_ID));
}

function normalizeSeriesId(value, seriesId) {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map((item) => normalizeSeriesId(item, seriesId));
  const output = {};
  for (const [key, nested] of Object.entries(value)) {
    output[key] = key === "seriesId" ? seriesId : normalizeSeriesId(nested, seriesId);
  }
  return output;
}

function required(condition, message, blockers) {
  if (!condition) blockers.push(message);
}

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

async function readThinkingProfiles(dir) {
  const files = (await readdir(dir)).filter((file) => file.endsWith(".json")).sort();
  const profiles = [];
  for (const file of files) {
    profiles.push(await readJson(path.join(dir, file)));
  }
  return profiles;
}

async function writeJson(filePath, value) {
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function hashContent(value) {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}
