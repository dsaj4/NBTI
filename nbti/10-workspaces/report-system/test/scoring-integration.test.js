import assert from "node:assert/strict";
import test from "node:test";

import { THINKERS_POC_PACK, REPLAY_PERSONAS } from "../../scoring-system/fixtures/thinkers-poc.js";
import { scoreAnswers } from "../../scoring-system/src/scoring.js";
import {
  THINKERS_POC_PERSON_CARDS,
  THINKERS_POC_REPORT_COPY,
  THINKERS_POC_SERIES,
} from "../fixtures/thinkers-poc-report.js";
import { generateReportPayload } from "../src/report.js";

test("generates reports from scoring-system POC replay results", () => {
  for (const replay of REPLAY_PERSONAS.filter((persona) => persona.kind === "stable")) {
    const scoreResult = scoreAnswers(THINKERS_POC_PACK, replay.answers);
    const report = generateReportPayload({
      scoreResult,
      series: THINKERS_POC_SERIES,
      personCards: THINKERS_POC_PERSON_CARDS,
      reportCopyMap: THINKERS_POC_REPORT_COPY,
      options: { generatedAt: `2026-05-18T00:00:00.000Z-${replay.id}` },
    });

    assert.equal(report.result.primaryPersonId, scoreResult.primaryPersonId);
    assert.equal(report.modules.whyMatched.items.length > 0, true);
    assert.equal(report.modules.actions.analytics.resultPersonId, scoreResult.primaryPersonId);
  }
});
