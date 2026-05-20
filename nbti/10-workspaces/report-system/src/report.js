const DEFAULT_DISCLAIMER =
  "本结果是基于公开文本和传统材料抽象出的思维模式匹配，不是心理诊断，也不代表人物本人授权或真实内心。";

const DEFAULT_SOURCE_MODE_NOTE =
  "NBti 测的是你如何思考，不是给你贴人格标签。报告内容来自已审核素材与结构化解释片段的组合。";

const VISIONTREE_URL = "http://visiontreeai.com/";

export function generateReportPayload(input) {
  const { scoreResult, series, personCards, reportCopyMap = {}, options = {} } = input ?? {};
  assertScoreResult(scoreResult);

  const cardIndex = buildPersonCardIndex(personCards);
  const primaryCard = cardIndex.get(scoreResult.primaryPersonId);
  if (!primaryCard) {
    throw new Error(`Missing person card for primary result ${scoreResult.primaryPersonId}`);
  }

  if (!isCardPublishable(primaryCard, options)) {
    throw new Error(`Person card ${primaryCard.personId} is not publishable`);
  }

  const warnings = [];
  const unknownExplanationKeys = [];
  const knownExplanationFragments = selectExplanationFragments(
    scoreResult.explanationKeys ?? [],
    reportCopyMap.explanationFragments ?? {},
    unknownExplanationKeys,
  );

  if (unknownExplanationKeys.length > 0) {
    warnings.push(...unknownExplanationKeys.map((key) => `unknownExplanationKey:${key}`));
  }

  const whyMatched =
    knownExplanationFragments.length > 0
      ? knownExplanationFragments
      : fallbackExplanationFragments(primaryCard, warnings);

  const dimensionShape = buildDimensionShapeModule(
    scoreResult.dimensionScores ?? {},
    scoreResult.dimensionShape ?? {},
    reportCopyMap.dimensionFragments ?? {},
  );

  const nearbyResults = buildNearbyResults(scoreResult, cardIndex, options);
  const hidden = buildHiddenState(scoreResult, reportCopyMap.hiddenRuleFragments ?? {}, warnings);
  const confidence = buildConfidenceState(scoreResult, reportCopyMap.confidenceFragments ?? {}, nearbyResults);
  const traceability = buildTraceability(primaryCard, whyMatched, hidden);

  const payload = {
    id: makeReportId(scoreResult, options.generatedAt),
    generatedAt: options.generatedAt ?? new Date().toISOString(),
    series: {
      id: series?.id ?? scoreResult.seriesId,
      version: series?.version ?? scoreResult.seriesVersion,
      title: series?.title ?? "思想家系列",
    },
    result: {
      primaryPersonId: scoreResult.primaryPersonId,
      displayName: primaryCard.display.displayName,
      resultName: primaryCard.display.resultName,
      tagline: primaryCard.display.tagline,
      matchLabel: makeMatchLabel(scoreResult),
      confidenceLevel: scoreResult.confidenceLevel,
      isHiddenResult: Boolean(scoreResult.isHiddenResult),
      triggeredRuleIds: scoreResult.triggeredRuleIds ?? [],
    },
    modules: {
      heroResult: buildHeroResultModule(scoreResult, primaryCard, hidden),
      personCard: buildPersonCardModule(primaryCard),
      whyMatched: buildWhyMatchedModule(scoreResult, whyMatched, confidence),
      dimensionShape,
      signatureScene: buildSignatureSceneModule(primaryCard),
      learnableMove: buildLearnableMoveModule(primaryCard),
      nearbyResults,
      actions: buildActionModule(primaryCard, scoreResult, hidden),
    },
    safety: {
      disclaimer: primaryCard.copy.safetyNote || DEFAULT_DISCLAIMER,
      sourceModeNote: DEFAULT_SOURCE_MODE_NOTE,
      qaRequired: primaryCard.status !== "READY",
      traceability,
      warnings,
    },
  };

  return payload;
}

function assertScoreResult(scoreResult) {
  if (!scoreResult?.seriesId) {
    throw new Error("Report generation requires scoreResult.seriesId");
  }
  if (!scoreResult.seriesVersion) {
    throw new Error("Report generation requires scoreResult.seriesVersion");
  }
  if (!scoreResult.primaryPersonId) {
    throw new Error("Report generation requires scoreResult.primaryPersonId");
  }
}

function buildPersonCardIndex(personCards = []) {
  return new Map(personCards.map((card) => [card.personId, card]));
}

function isCardPublishable(card, options) {
  const allowedStatuses = options.allowedCardStatuses ?? ["READY", "REVIEW", "DRAFT"];
  return allowedStatuses.includes(card.status);
}

function selectExplanationFragments(explanationKeys, fragmentsByKey, unknownKeys) {
  const selected = [];
  const seen = new Set();

  for (const key of explanationKeys) {
    if (seen.has(key)) continue;
    seen.add(key);

    const fragment = fragmentsByKey[key];
    if (!fragment) {
      unknownKeys.push(key);
      continue;
    }

    selected.push({ key, ...fragment });
    if (selected.length >= 5) break;
  }

  return selected;
}

function fallbackExplanationFragments(primaryCard, warnings) {
  warnings.push("fallbackExplanationFromPersonCard");
  return [
    {
      key: "fallback.person-card-model",
      title: "你的主线思维动作",
      copy: primaryCard.display.oneSentenceModel,
      sourceClaimIds: primaryCard.traceability?.sourceClaimIds ?? [],
    },
    ...(primaryCard.copy.strengths ?? []).slice(0, 2).map((strength, index) => ({
      key: `fallback.strength.${index + 1}`,
      title: "这会表现为",
      copy: strength,
      sourceClaimIds: primaryCard.traceability?.sourceClaimIds ?? [],
    })),
  ];
}

function buildDimensionShapeModule(dimensionScores, dimensionShape, dimensionFragments) {
  const items = Object.entries(dimensionScores)
    .map(([dimensionId, score]) => {
      const fragment = dimensionFragments[dimensionId] ?? {};
      return {
        dimensionId,
        label: fragment.label ?? dimensionId,
        score,
        shape: dimensionShape[dimensionId] ?? scoreToShape(score),
        copy: pickDimensionCopy(fragment, dimensionShape[dimensionId] ?? scoreToShape(score)),
        distanceFromMiddle: Math.abs(score - 50),
      };
    })
    .sort((a, b) => b.distanceFromMiddle - a.distanceFromMiddle || a.dimensionId.localeCompare(b.dimensionId))
    .slice(0, 3)
    .map(({ distanceFromMiddle, ...item }) => item);

  return {
    title: "你的思维形状",
    summary: "这里展示的是本次回答里最有区分度的几条倾向，不代表优劣。",
    items,
  };
}

function scoreToShape(score) {
  if (score >= 67) return "high";
  if (score <= 33) return "low";
  return "mid";
}

function pickDimensionCopy(fragment, shape) {
  if (shape === "high") return fragment.highCopy ?? fragment.copy ?? "你在这条维度上呈现出较强倾向。";
  if (shape === "low") return fragment.lowCopy ?? fragment.copy ?? "你在这条维度上呈现出另一侧倾向。";
  return fragment.midCopy ?? fragment.copy ?? "你在这条维度上比较居中。";
}

function buildNearbyResults(scoreResult, cardIndex, options) {
  const maxItems = options.maxNearbyResults ?? 2;
  const items = (scoreResult.secondaryPersonIds ?? [])
    .map((personId) => cardIndex.get(personId))
    .filter(Boolean)
    .slice(0, maxItems)
    .map((card) => ({
      personId: card.personId,
      displayName: card.display.displayName,
      resultName: card.display.resultName,
      tagline: card.display.tagline,
    }));

  const title =
    scoreResult.confidenceLevel === "low" || scoreResult.confidenceLevel === "tie-breaker-needed"
      ? "你也很靠近这些脑回路"
      : "你也带一点这些脑回路";

  return { title, items };
}

function buildHiddenState(scoreResult, hiddenRuleFragments, warnings) {
  if (!scoreResult.isHiddenResult) {
    return undefined;
  }

  const ruleIds = scoreResult.triggeredRuleIds ?? [];
  const fragments = ruleIds.map((ruleId) => hiddenRuleFragments[ruleId]).filter(Boolean);
  const missing = ruleIds.filter((ruleId) => !hiddenRuleFragments[ruleId]);
  if (missing.length > 0) {
    warnings.push(...missing.map((ruleId) => `missingHiddenRuleFragment:${ruleId}`));
  }

  return {
    badge: "隐藏结果",
    triggerExplanation:
      fragments[0]?.copy ??
      "你触发的不是随机彩蛋，而是一组比较少见的回答组合。正式上线前需要补齐隐藏规则解释文案。",
    triggeredRuleIds: ruleIds,
    fragments,
  };
}

function buildConfidenceState(scoreResult, confidenceFragments, nearbyResults) {
  const fallbackByLevel = {
    high: "这次回答给出了比较清晰的主结果。",
    medium: "这次回答有明确主线，也保留了一些相邻倾向。",
    low: "这次结果离另一个思想家很近，可以把它理解成边界型结果。",
    "tie-breaker-needed": "这次回答更像双结果状态，需要追加问题才能更稳定地区分。",
  };

  const fragment = confidenceFragments[scoreResult.confidenceLevel] ?? {};
  const secondary = nearbyResults.items[0];
  const copy =
    fragment.copy ??
    (scoreResult.confidenceLevel === "low" && secondary
      ? `这次结果离另一个思想家很近。你更靠近主结果，但也明显带着 ${secondary.resultName} 的处理方式。`
      : fallbackByLevel[scoreResult.confidenceLevel] ?? fallbackByLevel.medium);

  return {
    level: scoreResult.confidenceLevel,
    reason: scoreResult.lowConfidenceReason,
    tieBreakerGroupId: scoreResult.tieBreakerGroupId,
    copy,
  };
}

function buildTraceability(primaryCard, whyMatched, hidden) {
  const sourceClaimIds = new Set(primaryCard.traceability?.sourceClaimIds ?? []);
  const caseSeedIds = new Set(primaryCard.traceability?.caseSeedIds ?? []);
  const riskNoteIds = new Set(primaryCard.traceability?.riskNoteIds ?? []);
  const sourceIds = new Set(primaryCard.traceability?.sourceIds ?? []);

  for (const fragment of whyMatched) {
    for (const id of fragment.sourceClaimIds ?? []) sourceClaimIds.add(id);
    for (const id of fragment.caseSeedIds ?? []) caseSeedIds.add(id);
    for (const id of fragment.riskNoteIds ?? []) riskNoteIds.add(id);
  }

  for (const fragment of hidden?.fragments ?? []) {
    for (const id of fragment.sourceClaimIds ?? []) sourceClaimIds.add(id);
    for (const id of fragment.riskNoteIds ?? []) riskNoteIds.add(id);
  }

  return {
    sourceDossierId: primaryCard.traceability?.sourceDossierId,
    sourceClaimIds: [...sourceClaimIds],
    caseSeedIds: [...caseSeedIds],
    riskNoteIds: [...riskNoteIds],
    sourceIds: [...sourceIds],
  };
}

function makeReportId(scoreResult, generatedAt) {
  const stamp = generatedAt ?? "runtime";
  return `${scoreResult.seriesId}:${scoreResult.seriesVersion}:${scoreResult.primaryPersonId}:${stamp}`;
}

function makeMatchLabel(scoreResult) {
  if (scoreResult.isHiddenResult) return "隐藏结果";
  if (scoreResult.confidenceLevel === "tie-breaker-needed") return "双结果边界";
  if (scoreResult.confidenceLevel === "low") return "边界匹配";
  if (scoreResult.confidenceLevel === "medium") return "接近匹配";
  return "高匹配";
}

function buildHeroResultModule(scoreResult, primaryCard, hidden) {
  return {
    title: `你的脑回路更接近：${primaryCard.display.displayName}式${primaryCard.display.resultName}`,
    subtitle: primaryCard.display.tagline,
    badge: hidden?.badge,
    matchLabel: makeMatchLabel(scoreResult),
    safetyHint: `不是说你就是${primaryCard.display.displayName}，而是你的回答更接近一种公开思维模型。`,
    hiddenExplanation: hidden?.triggerExplanation,
  };
}

function buildPersonCardModule(primaryCard) {
  return {
    displayName: primaryCard.display.displayName,
    resultName: primaryCard.display.resultName,
    tagline: primaryCard.display.tagline,
    oneSentenceModel: primaryCard.display.oneSentenceModel,
    thinkingTags: primaryCard.display.thinkingTags ?? [],
    hitText: primaryCard.copy.hitText,
    strengths: primaryCard.copy.strengths ?? [],
    funnyRisks: primaryCard.copy.funnyRisks ?? [],
  };
}

function buildWhyMatchedModule(scoreResult, fragments, confidence) {
  return {
    title: "为什么像",
    confidence,
    explanationKeys: scoreResult.explanationKeys ?? [],
    items: fragments.map((fragment) => ({
      key: fragment.key,
      title: fragment.title,
      copy: fragment.copy,
    })),
  };
}

function buildSignatureSceneModule(primaryCard) {
  const scene = primaryCard.copy.signatureScene;
  return {
    title: scene.title,
    copy: scene.copy,
    caseSeedIds: scene.caseSeedIds ?? [],
    caseType: scene.caseType,
    historicityRisk: scene.historicityRisk,
    safetyHint: makeSceneSafetyHint(scene),
  };
}

function makeSceneSafetyHint(scene) {
  if (scene.caseType === "metaphor") return "这个场景按隐喻理解，不作为历史事件断言。";
  if (scene.caseType === "textual-example") return "这个场景来自文本案例，用于说明一种思维动作。";
  if (scene.caseType === "traditional-biography") return "这个场景来自传统叙事，需保留材料来源边界。";
  if (scene.historicityRisk === "medium" || scene.historicityRisk === "high") {
    return "这个场景用于说明公开材料中的思想形象，不推断人物真实内心。";
  }
  return "这个场景用于说明公开材料中的思维模型。";
}

function buildLearnableMoveModule(primaryCard) {
  return {
    title: "可以带走的小动作",
    copy: primaryCard.copy.learnableMove,
  };
}

function buildActionModule(primaryCard, scoreResult, hidden) {
  const displayName = primaryCard.display.displayName;
  const resultName = primaryCard.display.resultName;
  const shareTitle = hidden
    ? `我测出了隐藏思想家：${displayName}`
    : `我的思想家脑回路是：${resultName}`;

  return {
    share: {
      title: shareTitle,
      description: "NBti 测的是你如何思考，不是给你贴人格标签。来看看你的脑回路更接近哪位思想家。",
      line: primaryCard.copy.shareLine,
      ogTitle: shareTitle,
      ogDescription: primaryCard.display.tagline,
    },
    visionTree: {
      url: VISIONTREE_URL,
      label: "去 VisionTree 看更多思维模型",
      copy: "NBti 是 VisionTree 的趣味入口。这里先帮你看见一种思维路径，更多认知增强体验可以从官网继续了解。",
    },
    recommendSeries: {
      label: "推荐我想测的新系列",
      copy: "有想看的圈层、人物或主题，可以把灵感丢进队列。",
    },
    analytics: {
      resultPersonId: scoreResult.primaryPersonId,
      isHiddenResult: Boolean(scoreResult.isHiddenResult),
      confidenceLevel: scoreResult.confidenceLevel,
    },
  };
}
