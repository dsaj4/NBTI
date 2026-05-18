const DEFAULT_OPTIONS = {
  scoringVersion: "scoring-v0",
  directWeight: 0.6,
  dimensionWeight: 0.4,
  lowConfidenceMarginThreshold: 8,
  strongTieMarginThreshold: 4,
  hiddenStrongRegularMargin: 12,
  hiddenStrongRuleConfidence: 0.85,
  hiddenThresholdTolerance: 3,
};

export function scoreAnswers(seriesPack, answers, options = {}) {
  const config = { ...DEFAULT_OPTIONS, ...options };
  const context = buildContext(seriesPack);
  const selectedAnswerTrace = selectAnswers(context.questions, answers);
  const dimensionScoresRaw = sumWeights(context.dimensionIds, selectedAnswerTrace, "dimensionWeights");
  const dimensionMaxAbs = calculateDimensionMaxAbs(context.dimensionIds, context.questions);
  const { dimensionScores, warnings } = normalizeDimensionScores(dimensionScoresRaw, dimensionMaxAbs);
  const dimensionShape = shapeDimensions(dimensionScores);

  const directPersonScoresRaw = sumWeights(context.personIds, selectedAnswerTrace, "personWeights");
  const directPersonMaxPositive = calculatePersonMaxPositive(context.personIds, context.questions);
  const directPersonScores = normalizePositiveScores(directPersonScoresRaw, directPersonMaxPositive);
  const dimensionSimilarityScores = calculateDimensionSimilarityScores(context.people, dimensionScores);
  const regularScores = combineRegularScores(directPersonScores, dimensionSimilarityScores, config);
  const rankedRegular = rankScores(regularScores);

  const top1 = rankedRegular[0] ?? { id: undefined, score: 0 };
  const top2 = rankedRegular[1] ?? { id: undefined, score: 0 };
  const regularMargin = roundScore(top1.score - top2.score);
  const lowConfidence = classifyConfidence(top1.id, top2.id, regularMargin, config);

  const hiddenRuleEvaluations = evaluateHiddenRules(
    seriesPack.hiddenTriggerRules ?? [],
    dimensionScores,
    selectedAnswerTrace,
    config,
  );
  const hiddenDecision = chooseHiddenResult(hiddenRuleEvaluations, regularMargin, config);

  const primaryPersonId = hiddenDecision ? hiddenDecision.hiddenPersonId : top1.id;
  const isHiddenResult = Boolean(hiddenDecision);
  const triggeredRuleIds = hiddenDecision ? [hiddenDecision.ruleId] : [];
  const secondaryPersonIds = rankedRegular
    .map((entry) => entry.id)
    .filter((personId) => personId !== primaryPersonId)
    .slice(0, 3);
  const explanationKeys = collectExplanationKeys(selectedAnswerTrace, hiddenDecision);

  return {
    seriesId: seriesPack.id,
    seriesVersion: seriesPack.version,
    scoringVersion: config.scoringVersion,
    primaryPersonId,
    secondaryPersonIds,
    isHiddenResult,
    hiddenPersonId: hiddenDecision?.hiddenPersonId,
    triggeredRuleIds,
    dimensionScoresRaw,
    dimensionScores,
    dimensionShape,
    directPersonScores,
    dimensionSimilarityScores,
    regularScores,
    top1Score: roundScore(top1.score),
    top2Score: roundScore(top2.score),
    margin: regularMargin,
    confidenceLevel: hiddenDecision ? "high" : lowConfidence.confidenceLevel,
    lowConfidenceReason: hiddenDecision ? undefined : lowConfidence.lowConfidenceReason,
    tieBreakerGroupId: hiddenDecision ? undefined : lowConfidence.tieBreakerGroupId,
    explanationKeys,
    selectedAnswerTrace,
    diagnostics: {
      algorithm: "weighted-direct-plus-dimension-similarity",
      directWeight: config.directWeight,
      dimensionWeight: config.dimensionWeight,
      hiddenRuleEvaluations,
      warnings,
    },
  };
}

function buildContext(seriesPack) {
  if (!seriesPack?.id) {
    throw new Error("Series pack must include an id");
  }

  const dimensionIds = (seriesPack.dimensions ?? []).map((dimension) => dimension.id);
  const people = [...(seriesPack.people ?? []), ...(seriesPack.hiddenPeople ?? [])];
  const regularPeople = seriesPack.people ?? [];
  const personIds = regularPeople.map((person) => person.personId);
  const questions = seriesPack.questions ?? [];

  if (dimensionIds.length === 0) {
    throw new Error("Series pack must include dimensions");
  }

  if (personIds.length === 0) {
    throw new Error("Series pack must include people");
  }

  if (questions.length === 0) {
    throw new Error("Series pack must include questions");
  }

  return { dimensionIds, people: regularPeople, allPeople: people, personIds, questions };
}

function selectAnswers(questions, answers) {
  return questions.map((question) => {
    const optionId = answers[question.id];
    if (!optionId) {
      throw new Error(`Missing answer for question ${question.id}`);
    }

    const option = question.options?.find((candidate) => candidate.id === optionId);
    if (!option) {
      throw new Error(`Unknown option ${question.id}:${optionId}`);
    }

    return {
      questionId: question.id,
      optionId: option.id,
      dimensionWeights: option.dimensionWeights ?? {},
      personWeights: option.personWeights ?? {},
      explanationKeys: option.explanationKeys ?? [],
    };
  });
}

function sumWeights(ids, selectedAnswerTrace, weightField) {
  const result = Object.fromEntries(ids.map((id) => [id, 0]));

  for (const trace of selectedAnswerTrace) {
    const weights = trace[weightField] ?? {};
    for (const id of ids) {
      result[id] += weights[id] ?? 0;
    }
  }

  return result;
}

function calculateDimensionMaxAbs(dimensionIds, questions) {
  const result = Object.fromEntries(dimensionIds.map((id) => [id, 0]));

  for (const question of questions) {
    for (const dimensionId of dimensionIds) {
      const maxForQuestion = Math.max(
        0,
        ...(question.options ?? []).map((option) => Math.abs(option.dimensionWeights?.[dimensionId] ?? 0)),
      );
      result[dimensionId] += maxForQuestion;
    }
  }

  return result;
}

function normalizeDimensionScores(rawScores, maxAbsByDimension) {
  const dimensionScores = {};
  const warnings = [];

  for (const [dimensionId, rawScore] of Object.entries(rawScores)) {
    const maxAbs = maxAbsByDimension[dimensionId] ?? 0;
    if (maxAbs === 0) {
      dimensionScores[dimensionId] = 50;
      warnings.push(`dimensionNotCovered:${dimensionId}`);
      continue;
    }

    dimensionScores[dimensionId] = clamp(Math.round(((rawScore + maxAbs) / (2 * maxAbs)) * 100), 0, 100);
  }

  return { dimensionScores, warnings };
}

function shapeDimensions(dimensionScores) {
  return Object.fromEntries(
    Object.entries(dimensionScores).map(([dimensionId, score]) => {
      if (score >= 67) return [dimensionId, "high"];
      if (score <= 33) return [dimensionId, "low"];
      return [dimensionId, "mid"];
    }),
  );
}

function calculatePersonMaxPositive(personIds, questions) {
  const result = Object.fromEntries(personIds.map((id) => [id, 0]));

  for (const question of questions) {
    for (const personId of personIds) {
      const maxForQuestion = Math.max(
        0,
        ...(question.options ?? []).map((option) => option.personWeights?.[personId] ?? 0),
      );
      result[personId] += maxForQuestion;
    }
  }

  return result;
}

function normalizePositiveScores(rawScores, maxPositiveByPerson) {
  return Object.fromEntries(
    Object.entries(rawScores).map(([personId, rawScore]) => {
      const maxPositive = maxPositiveByPerson[personId] ?? 0;
      const normalized = maxPositive === 0 ? 0 : Math.round((rawScore / maxPositive) * 100);
      return [personId, clamp(normalized, 0, 100)];
    }),
  );
}

function calculateDimensionSimilarityScores(people, dimensionScores) {
  return Object.fromEntries(
    people.map((person) => {
      const profileScores = mapProfileDimensions(person.coreDimensions ?? {}, Object.keys(dimensionScores));
      const averageDiff =
        Object.keys(dimensionScores).reduce((sum, dimensionId) => {
          return sum + Math.abs(dimensionScores[dimensionId] - profileScores[dimensionId]);
        }, 0) / Object.keys(dimensionScores).length;

      return [person.personId, roundScore(100 - averageDiff)];
    }),
  );
}

function mapProfileDimensions(coreDimensions, dimensionIds) {
  return Object.fromEntries(
    dimensionIds.map((dimensionId) => {
      const value = coreDimensions[dimensionId] ?? 0;
      return [dimensionId, clamp((value + 2) * 25, 0, 100)];
    }),
  );
}

function combineRegularScores(directPersonScores, dimensionSimilarityScores, config) {
  return Object.fromEntries(
    Object.keys(directPersonScores).map((personId) => {
      const score =
        directPersonScores[personId] * config.directWeight +
        (dimensionSimilarityScores[personId] ?? 0) * config.dimensionWeight;
      return [personId, roundScore(score)];
    }),
  );
}

function rankScores(scores) {
  return Object.entries(scores)
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

function classifyConfidence(top1Id, top2Id, margin, config) {
  if (margin < config.strongTieMarginThreshold) {
    return {
      confidenceLevel: "tie-breaker-needed",
      lowConfidenceReason: "narrow-margin",
      tieBreakerGroupId: makeTieBreakerGroupId(top1Id, top2Id),
    };
  }

  if (margin < config.lowConfidenceMarginThreshold) {
    return {
      confidenceLevel: "low",
      lowConfidenceReason: "narrow-margin",
      tieBreakerGroupId: makeTieBreakerGroupId(top1Id, top2Id),
    };
  }

  return { confidenceLevel: "high" };
}

function makeTieBreakerGroupId(a, b) {
  const pair = new Set([a, b].filter(Boolean));
  const knownGroups = [
    ["socrates", "plato"],
    ["marx", "nietzsche"],
  ];
  const knownGroup = knownGroups.find((group) => group.every((personId) => pair.has(personId)));
  if (knownGroup) {
    return knownGroup.join("__");
  }

  return [a, b].filter(Boolean).sort((left, right) => left.localeCompare(right, "en")).join("__");
}

function evaluateHiddenRules(rules, dimensionScores, selectedAnswerTrace, config) {
  return rules.map((rule) => {
    const failedConditions = [];
    let matchedConditions = 0;

    for (const condition of rule.conditions ?? []) {
      const matched = evaluateHiddenCondition(condition, dimensionScores, selectedAnswerTrace, config);
      if (matched) {
        matchedConditions += 1;
      } else {
        failedConditions.push(condition.expression ?? condition.type);
      }
    }

    const totalConditions = rule.conditions?.length ?? 0;
    const confidence = totalConditions === 0 ? 0 : roundScore(matchedConditions / totalConditions);
    const matched = confidence >= (rule.minConfidence ?? 1);

    return {
      ruleId: rule.id,
      hiddenPersonId: rule.hiddenPersonId,
      matched,
      confidence,
      failedConditions,
      explanationKeys: rule.explanationKeys ?? [],
    };
  });
}

function evaluateHiddenCondition(condition, dimensionScores, selectedAnswerTrace, config) {
  if (condition.type === "dimension-threshold") {
    return evaluateThresholdExpression(condition.expression, dimensionScores, config.hiddenThresholdTolerance);
  }

  if (condition.type === "option-combo" || condition.type === "tie-breaker-answer") {
    return evaluateOptionCombo(condition.expression, selectedAnswerTrace);
  }

  if (condition.type === "contrast-pattern") {
    return evaluateThresholdExpression(condition.expression, dimensionScores, config.hiddenThresholdTolerance);
  }

  return false;
}

function evaluateThresholdExpression(expression, dimensionScores, tolerance = 0) {
  const match = expression?.match(/^([A-Z0-9_]+)\s*(>=|<=|>|<|==)\s*(\d+(?:\.\d+)?)$/);
  if (!match) {
    return false;
  }

  const [, dimensionId, operator, thresholdText] = match;
  const score = dimensionScores[dimensionId];
  const threshold = Number(thresholdText);
  if (score === undefined) {
    return false;
  }

  if (operator === ">=") return score + tolerance >= threshold;
  if (operator === "<=") return score - tolerance <= threshold;
  if (operator === ">") return score + tolerance > threshold;
  if (operator === "<") return score - tolerance < threshold;
  return score === threshold;
}

function evaluateOptionCombo(expression, selectedAnswerTrace) {
  const requiredPairs = expression?.split("&&").map((part) => part.trim()) ?? [];
  const selected = new Set(selectedAnswerTrace.map((trace) => `${trace.questionId}:${trace.optionId}`));
  return requiredPairs.length > 0 && requiredPairs.every((pair) => selected.has(pair));
}

function chooseHiddenResult(hiddenRuleEvaluations, regularMargin, config) {
  const matchedRules = hiddenRuleEvaluations
    .filter((evaluation) => evaluation.matched)
    .sort((a, b) => b.confidence - a.confidence || a.ruleId.localeCompare(b.ruleId));

  const best = matchedRules[0];
  if (!best) {
    return undefined;
  }

  if (regularMargin >= config.hiddenStrongRegularMargin && best.confidence < config.hiddenStrongRuleConfidence) {
    return undefined;
  }

  return best;
}

function collectExplanationKeys(selectedAnswerTrace, hiddenDecision) {
  const counts = new Map();

  for (const trace of selectedAnswerTrace) {
    for (const key of trace.explanationKeys ?? []) {
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }

  for (const key of hiddenDecision?.explanationKeys ?? []) {
    counts.set(key, (counts.get(key) ?? 0) + 10);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .map(([key]) => key);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function roundScore(value) {
  return Math.round(value * 100) / 100;
}
