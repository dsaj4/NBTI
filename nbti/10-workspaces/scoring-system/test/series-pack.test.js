import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { scoreAnswers } from "../src/scoring.js";

const SERIES_PACK = JSON.parse(
  readFileSync(new URL("../../../30-series-packs/thinkers-poc/series-pack.json", import.meta.url), "utf8"),
);

test("series pack is directly consumable by scoring replay", () => {
  assert.equal(SERIES_PACK.authority, "series-pack");
  assert.equal(SERIES_PACK.build.blockers.length, 0);

  for (const replay of SERIES_PACK.replayPersonas.filter((item) => item.kind === "stable")) {
    const result = scoreAnswers(SERIES_PACK, replay.answers, SERIES_PACK.scoring);

    assert.equal(result.seriesId, SERIES_PACK.id);
    assert.equal(result.seriesVersion, SERIES_PACK.version);
    assert.equal(result.primaryPersonId, replay.intendedResultPersonId);
  }
});

test("series pack boundary replay keeps expected tie groups", () => {
  for (const replay of SERIES_PACK.replayPersonas.filter((item) => item.kind === "boundary")) {
    const result = scoreAnswers(SERIES_PACK, replay.answers, {
      ...SERIES_PACK.scoring,
      lowConfidenceMarginThreshold: 14,
      strongTieMarginThreshold: 6,
    });

    assert.match(result.confidenceLevel, /low|tie-breaker-needed/);
    assert.equal(result.tieBreakerGroupId, replay.expectedTieBreakerGroupId);
  }
});
