import assert from "node:assert/strict";
import test from "node:test";

import { scoreAnswers } from "../src/scoring.js";

const DIMENSIONS = [
  "D1_CONCEPT_VS_SITUATION",
  "D2_STRUCTURE_VS_MODEL",
  "D3_VALUE_REVALUATION",
  "D4_INTERVENTION_VS_MINIMAL_ACTION",
  "D5_PRINCIPLE_VS_DETOUR",
  "D6_SELF_CREATION_VS_COMMON_STRUCTURE",
];

function option(id, dimensionWeights, personWeights, explanationKeys) {
  return { id, label: id, dimensionWeights, personWeights, explanationKeys };
}

function question(id, options) {
  return { id, seriesId: "thinkers-poc", status: "READY", options };
}

function makeSeriesPack() {
  return {
    id: "thinkers-poc",
    version: "2026-05-18-poc",
    dimensions: DIMENSIONS.map((id) => ({ id })),
    people: [
      {
        personId: "socrates",
        coreDimensions: {
          D1_CONCEPT_VS_SITUATION: 2,
          D2_STRUCTURE_VS_MODEL: 0,
          D3_VALUE_REVALUATION: 0,
          D4_INTERVENTION_VS_MINIMAL_ACTION: 0,
          D5_PRINCIPLE_VS_DETOUR: 2,
          D6_SELF_CREATION_VS_COMMON_STRUCTURE: 0,
        },
      },
      {
        personId: "laozi",
        coreDimensions: {
          D1_CONCEPT_VS_SITUATION: -2,
          D2_STRUCTURE_VS_MODEL: 0,
          D3_VALUE_REVALUATION: -1,
          D4_INTERVENTION_VS_MINIMAL_ACTION: -2,
          D5_PRINCIPLE_VS_DETOUR: -2,
          D6_SELF_CREATION_VS_COMMON_STRUCTURE: 0,
        },
      },
      {
        personId: "plato",
        coreDimensions: {
          D1_CONCEPT_VS_SITUATION: 1,
          D2_STRUCTURE_VS_MODEL: -2,
          D3_VALUE_REVALUATION: -1,
          D4_INTERVENTION_VS_MINIMAL_ACTION: 0,
          D5_PRINCIPLE_VS_DETOUR: 1,
          D6_SELF_CREATION_VS_COMMON_STRUCTURE: 0,
        },
      },
      {
        personId: "marx",
        coreDimensions: {
          D1_CONCEPT_VS_SITUATION: 0,
          D2_STRUCTURE_VS_MODEL: 2,
          D3_VALUE_REVALUATION: 0,
          D4_INTERVENTION_VS_MINIMAL_ACTION: 2,
          D5_PRINCIPLE_VS_DETOUR: 0,
          D6_SELF_CREATION_VS_COMMON_STRUCTURE: -2,
        },
      },
      {
        personId: "nietzsche",
        coreDimensions: {
          D1_CONCEPT_VS_SITUATION: 0,
          D2_STRUCTURE_VS_MODEL: 0,
          D3_VALUE_REVALUATION: 2,
          D4_INTERVENTION_VS_MINIMAL_ACTION: 2,
          D5_PRINCIPLE_VS_DETOUR: 0,
          D6_SELF_CREATION_VS_COMMON_STRUCTURE: 2,
        },
      },
    ],
    hiddenPeople: [{ personId: "heraclitus" }],
    questions: [
      question("Q1", [
        option("A", { D1_CONCEPT_VS_SITUATION: 2, D5_PRINCIPLE_VS_DETOUR: 1 }, { socrates: 2 }, ["move.definition-check"]),
        option("B", { D1_CONCEPT_VS_SITUATION: -2, D4_INTERVENTION_VS_MINIMAL_ACTION: -2 }, { laozi: 2 }, ["move.reduce-intervention"]),
        option("C", { D2_STRUCTURE_VS_MODEL: 2, D6_SELF_CREATION_VS_COMMON_STRUCTURE: -1 }, { marx: 2 }, ["move.structure-backside"]),
        option("D", { D2_STRUCTURE_VS_MODEL: -2, D1_CONCEPT_VS_SITUATION: 1 }, { plato: 2 }, ["move.ideal-model"]),
      ]),
      question("Q2", [
        option("A", { D2_STRUCTURE_VS_MODEL: 2, D4_INTERVENTION_VS_MINIMAL_ACTION: 1 }, { marx: 2 }, ["move.structure-backside"]),
        option("B", { D3_VALUE_REVALUATION: 2, D6_SELF_CREATION_VS_COMMON_STRUCTURE: 2 }, { nietzsche: 2 }, ["move.value-genealogy"]),
        option("C", { D1_CONCEPT_VS_SITUATION: 2 }, { socrates: 2 }, ["move.definition-check"]),
        option("D", { D4_INTERVENTION_VS_MINIMAL_ACTION: -2, D5_PRINCIPLE_VS_DETOUR: -1 }, { laozi: 2 }, ["move.reduce-intervention"]),
      ]),
      question("Q3", [
        option("A", { D4_INTERVENTION_VS_MINIMAL_ACTION: -2, D5_PRINCIPLE_VS_DETOUR: -1 }, { laozi: 2 }, ["move.empty-space"]),
        option("B", { D2_STRUCTURE_VS_MODEL: -2, D1_CONCEPT_VS_SITUATION: 1 }, { plato: 2 }, ["move.ideal-model"]),
        option("C", { D2_STRUCTURE_VS_MODEL: 1 }, { marx: 1 }, ["move.classify"]),
        option("D", { D1_CONCEPT_VS_SITUATION: 2 }, { socrates: 2 }, ["move.definition-check"]),
      ]),
    ],
    hiddenTriggerRules: [
      {
        id: "H-HERACLITUS-CONTRAST",
        hiddenPersonId: "heraclitus",
        status: "REVIEW",
        minConfidence: 0.72,
        conditions: [
          { type: "dimension-threshold", expression: "D1_CONCEPT_VS_SITUATION >= 70" },
          { type: "dimension-threshold", expression: "D4_INTERVENTION_VS_MINIMAL_ACTION <= 35" },
        ],
        explanationKeys: ["move.contrast-pattern"],
      },
    ],
  };
}

test("scores a stable primary person using direct weights and dimension similarity", () => {
  const result = scoreAnswers(makeSeriesPack(), { Q1: "A", Q2: "C", Q3: "D" });

  assert.equal(result.primaryPersonId, "socrates");
  assert.equal(result.isHiddenResult, false);
  assert.equal(result.seriesId, "thinkers-poc");
  assert.equal(result.seriesVersion, "2026-05-18-poc");
  assert.equal(result.confidenceLevel, "high");
  assert.ok(result.dimensionScores.D1_CONCEPT_VS_SITUATION > 80);
  assert.ok(result.explanationKeys.includes("move.definition-check"));
  assert.equal(result.selectedAnswerTrace.length, 3);
});

test("marks narrow regular results as tie-breaker needed", () => {
  const result = scoreAnswers(
    makeSeriesPack(),
    { Q1: "A", Q2: "C", Q3: "B" },
    { lowConfidenceMarginThreshold: 20, strongTieMarginThreshold: 12 },
  );

  assert.equal(result.confidenceLevel, "tie-breaker-needed");
  assert.equal(result.lowConfidenceReason, "narrow-margin");
  assert.equal(result.tieBreakerGroupId, "socrates__plato");
});

test("allows a high-confidence hidden rule to cover the regular primary result", () => {
  const result = scoreAnswers(makeSeriesPack(), { Q1: "A", Q2: "D", Q3: "A" });

  assert.equal(result.primaryPersonId, "heraclitus");
  assert.equal(result.hiddenPersonId, "heraclitus");
  assert.equal(result.isHiddenResult, true);
  assert.deepEqual(result.triggeredRuleIds, ["H-HERACLITUS-CONTRAST"]);
  assert.ok(result.secondaryPersonIds.includes("socrates"));
  assert.ok(result.explanationKeys.includes("move.contrast-pattern"));
});

test("throws a clear error for an unknown option id", () => {
  assert.throws(
    () => scoreAnswers(makeSeriesPack(), { Q1: "Z", Q2: "C", Q3: "D" }),
    /Unknown option Q1:Z/,
  );
});

test("throws a clear error when an answer is missing", () => {
  assert.throws(
    () => scoreAnswers(makeSeriesPack(), { Q1: "A", Q2: "C" }),
    /Missing answer for question Q3/,
  );
});
