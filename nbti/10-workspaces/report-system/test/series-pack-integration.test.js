import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { scoreAnswers } from "../../scoring-system/src/scoring.js";
import { generateReportPayload } from "../src/report.js";

const SERIES_PACK = JSON.parse(
  readFileSync(new URL("../../../30-series-packs/thinkers-poc/series-pack.json", import.meta.url), "utf8"),
);

test("series pack can drive scoring-to-report integration", () => {
  for (const replay of SERIES_PACK.replayPersonas.filter((item) => item.kind === "stable")) {
    const scoreResult = scoreAnswers(SERIES_PACK, replay.answers, SERIES_PACK.scoring);
    const report = generateReportPayload({
      scoreResult,
      series: {
        id: SERIES_PACK.id,
        version: SERIES_PACK.version,
        title: SERIES_PACK.metadata.title,
      },
      personCards: SERIES_PACK.personCards,
      reportCopyMap: SERIES_PACK.reportCopyMap,
      options: { generatedAt: `${SERIES_PACK.build.builtAt}-${replay.id}` },
    });

    assert.equal(report.series.id, SERIES_PACK.id);
    assert.equal(report.series.version, SERIES_PACK.version);
    assert.equal(report.result.primaryPersonId, scoreResult.primaryPersonId);
    assert.equal(report.modules.whyMatched.items.length > 0, true);
    assert.equal(report.safety.warnings.length, 0);
  }
});
