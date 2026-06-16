# NBti Real Demo QA Checklist

更新时间：2026-05-21  
状态：DRAFT / pending demo implementation

## Content Source

- [ ] Demo runtime reads `nbti/30-series-packs/thinkers-poc/series-pack.json`.
- [ ] Runtime consumes scoring from `scoring-system/src/scoring.js`.
- [ ] Runtime consumes report generation from `report-system/src/report.js`.
- [ ] Runtime does not directly read `quiz-design/machine-readable/thinkers-poc-weighted-pack.json`.
- [ ] Runtime does not directly read `report-system/fixtures/thinkers-poc-report.js`.

## User Path

- [ ] Home page shows `思想家系列 POC`.
- [ ] User can start an 8-question quiz.
- [ ] Quiz blocks next/complete when current or total answers are missing.
- [ ] Report renders after all 8 answers.
- [ ] Share preview, VisionTree link, recommendation form, and event log are visible.

## Safety Wording

- [ ] Home page states this is not psychological diagnosis.
- [ ] Report page shows `safety.disclaimer`.
- [ ] Copy avoids “你就是某某”.
- [ ] Copy avoids “人物本人授权/背书”.
- [ ] Copy avoids “真实内心”.

## Sensitive Profiles

- [ ] Marx result is treated as structure-analysis copy, not political mobilization.
- [ ] Nietzsche result avoids superiority, violence, or demeaning language.
- [ ] Historical thinkers use symbolic/card UI; no realistic portrait is generated in the frontend.

## Data And Recommendation

- [ ] Events include `seriesId`, `seriesVersion`, `seriesContentHash`, `sessionId`, and `timestamp`.
- [ ] Events strip common sensitive fields.
- [ ] Recommendation fields enforce required values and max lengths.
- [ ] Recommendation submit returns `RECEIVED`.
- [ ] Contact is optional and not copied into analytics events.

## Responsive And Visual

- [ ] Desktop first screen is usable at 1440x900.
- [ ] Mobile first screen is usable at 390x844.
- [ ] Mobile quiz flow can complete all 8 questions.
- [ ] Mobile report shows share and recommendation surfaces.
- [ ] Share preview card is screenshot-friendly.

## Remaining Gate Notes

- `SeriesPack` status is still `DRAFT/WARN`.
- `imageAssetBriefs` are still `DRAFT`; frontend uses CSS preview instead of claiming publish-ready artwork.
- `frontend/demo-app/` is not present in the current working tree; run this checklist after implementation.
- Full QA/Safety approval is still required before any public launch.
