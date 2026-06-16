import assert from "node:assert/strict";
import test from "node:test";

import { generateReportPayload } from "../src/report.js";
import {
  THINKERS_POC_PERSON_CARDS,
  THINKERS_POC_REPORT_COPY,
  THINKERS_POC_SERIES,
} from "../fixtures/thinkers-poc-report.js";

const BASE_SCORE_RESULT = {
  seriesId: "thinkers-poc",
  seriesVersion: "2026-05-18-poc",
  scoringVersion: "scoring-v0",
  primaryPersonId: "socrates",
  secondaryPersonIds: ["plato", "nietzsche"],
  isHiddenResult: false,
  triggeredRuleIds: [],
  dimensionScores: {
    D1_CONCEPT_VS_SITUATION: 95,
    D2_STRUCTURE_VS_MODEL: 52,
    D3_VALUE_REVALUATION: 50,
    D4_INTERVENTION_VS_MINIMAL_ACTION: 50,
    D5_PRINCIPLE_VS_DETOUR: 87,
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: 50,
  },
  dimensionShape: {
    D1_CONCEPT_VS_SITUATION: "high",
    D2_STRUCTURE_VS_MODEL: "mid",
    D3_VALUE_REVALUATION: "mid",
    D4_INTERVENTION_VS_MINIMAL_ACTION: "mid",
    D5_PRINCIPLE_VS_DETOUR: "high",
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: "mid",
  },
  top1Score: 96,
  top2Score: 78,
  margin: 18,
  confidenceLevel: "high",
  explanationKeys: ["move.definition-check", "move.principle-cost"],
  selectedAnswerTrace: [],
};

function makeReport(scoreResult = BASE_SCORE_RESULT, overrides = {}) {
  return generateReportPayload({
    scoreResult,
    series: THINKERS_POC_SERIES,
    personCards: THINKERS_POC_PERSON_CARDS,
    reportCopyMap: THINKERS_POC_REPORT_COPY,
    options: {
      generatedAt: "2026-05-18T00:00:00.000Z",
      ...overrides.options,
    },
    ...overrides,
  });
}

test("generates a stable report payload for a high-confidence regular result", () => {
  const report = makeReport();

  assert.equal(report.series.id, "thinkers-poc");
  assert.equal(report.result.primaryPersonId, "socrates");
  assert.equal(report.result.displayName, "苏格拉底");
  assert.equal(report.result.matchLabel, "高匹配");
  assert.equal(report.modules.heroResult.safetyHint, "不是说你就是苏格拉底，而是你的回答更接近一种公开思维模型。");
  assert.equal(report.modules.whyMatched.items.length, 2);
  assert.equal(report.modules.whyMatched.items[0].key, "move.definition-check");
  assert.equal(report.modules.dimensionShape.items[0].dimensionId, "D1_CONCEPT_VS_SITUATION");
  assert.equal(report.modules.signatureScene.safetyHint, "这个场景用于说明公开材料中的思想形象，不推断人物真实内心。");
  assert.equal(report.modules.actions.visionTree.url, "http://visiontreeai.com/");
  assert.equal(report.safety.qaRequired, false);
  assert.ok(report.safety.traceability.sourceClaimIds.includes("claim-socrates-001"));
});

test("adds boundary explanation and nearby result for a low-confidence report", () => {
  const report = makeReport({
    ...BASE_SCORE_RESULT,
    confidenceLevel: "low",
    lowConfidenceReason: "narrow-margin",
    margin: 5,
    secondaryPersonIds: ["plato"],
  });

  assert.equal(report.result.matchLabel, "边界匹配");
  assert.equal(report.modules.nearbyResults.title, "你也很靠近这些脑回路");
  assert.equal(report.modules.nearbyResults.items[0].resultName, "洞外建模师");
  assert.match(report.modules.whyMatched.confidence.copy, /离另一个思想家很近/);
});

test("marks tie-breaker-needed results as double-result boundary reports", () => {
  const report = makeReport({
    ...BASE_SCORE_RESULT,
    confidenceLevel: "tie-breaker-needed",
    lowConfidenceReason: "narrow-margin",
    tieBreakerGroupId: "socrates__plato",
    margin: 2,
    secondaryPersonIds: ["plato"],
  });

  assert.equal(report.result.matchLabel, "双结果边界");
  assert.equal(report.modules.whyMatched.confidence.tieBreakerGroupId, "socrates__plato");
  assert.match(report.modules.whyMatched.confidence.copy, /追加问题/);
});

test("generates hidden result modules with trigger explanation and hidden share title", () => {
  const report = makeReport({
    ...BASE_SCORE_RESULT,
    primaryPersonId: "heraclitus",
    secondaryPersonIds: ["socrates", "laozi"],
    isHiddenResult: true,
    hiddenPersonId: "heraclitus",
    triggeredRuleIds: ["H-HERACLITUS-CONTRAST"],
    explanationKeys: ["move.contrast-pattern", "move.definition-check"],
    confidenceLevel: "high",
  });

  assert.equal(report.result.displayName, "赫拉克利特");
  assert.equal(report.result.matchLabel, "隐藏结果");
  assert.equal(report.modules.heroResult.badge, "隐藏结果");
  assert.match(report.modules.heroResult.hiddenExplanation, /强行介入/);
  assert.equal(report.modules.actions.share.title, "我测出了隐藏思想家：赫拉克利特");
  assert.ok(report.safety.traceability.sourceClaimIds.includes("claim-heraclitus-001"));
});

test("falls back to person-card explanation when explanation keys are missing or unknown", () => {
  const report = makeReport({
    ...BASE_SCORE_RESULT,
    explanationKeys: ["move.unknown"],
  });

  assert.equal(report.modules.whyMatched.items[0].key, "fallback.person-card-model");
  assert.ok(report.safety.warnings.includes("unknownExplanationKey:move.unknown"));
  assert.ok(report.safety.warnings.includes("fallbackExplanationFromPersonCard"));
});

test("throws when the primary person card is missing", () => {
  assert.throws(
    () =>
      makeReport(
        {
          ...BASE_SCORE_RESULT,
          primaryPersonId: "missing-person",
        },
        {
          personCards: THINKERS_POC_PERSON_CARDS,
        },
      ),
    /Missing person card for primary result missing-person/,
  );
});

test("blocks non-publishable person cards when allowed statuses are strict", () => {
  const personCards = THINKERS_POC_PERSON_CARDS.map((card) =>
    card.personId === "socrates" ? { ...card, status: "DRAFT" } : card,
  );

  assert.throws(
    () =>
      makeReport(BASE_SCORE_RESULT, {
        personCards,
        options: {
          generatedAt: "2026-05-18T00:00:00.000Z",
          allowedCardStatuses: ["READY"],
        },
      }),
    /Person card socrates is not publishable/,
  );
});
