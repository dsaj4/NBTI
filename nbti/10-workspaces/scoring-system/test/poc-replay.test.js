import assert from "node:assert/strict";
import test from "node:test";

import { scoreAnswers } from "../src/scoring.js";
import { REPLAY_PERSONAS, THINKERS_POC_PACK } from "../fixtures/thinkers-poc.js";

for (const replay of REPLAY_PERSONAS.filter((item) => item.kind === "stable")) {
  test(`POC replay ${replay.id} resolves to ${replay.intendedResultPersonId}`, () => {
    const result = scoreAnswers(THINKERS_POC_PACK, replay.answers);

    assert.equal(result.primaryPersonId, replay.intendedResultPersonId);
    assert.equal(result.confidenceLevel, "high");
    assert.deepEqual(result.secondaryPersonIds.slice(0, replay.expectedTop3.length - 1), replay.expectedTop3.slice(1));
  });
}

for (const replay of REPLAY_PERSONAS.filter((item) => item.kind === "boundary")) {
  test(`POC replay ${replay.id} is marked low confidence`, () => {
    const result = scoreAnswers(THINKERS_POC_PACK, replay.answers, {
      lowConfidenceMarginThreshold: 14,
      strongTieMarginThreshold: 6,
    });

    assert.match(result.confidenceLevel, /low|tie-breaker-needed/);
    assert.equal(result.lowConfidenceReason, "narrow-margin");
    assert.equal(result.tieBreakerGroupId, replay.expectedTieBreakerGroupId);
  });
}
