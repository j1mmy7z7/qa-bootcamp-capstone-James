# Release Recommendation

**Hold.** The feature is not ready to release yet. The [release criteria](test_plan.md) say to hold if the category filter disappears after a search, the selected sort is dropped, or any API test fails. All three happened (see the [defect report](defects.md)).

## What Was Tested

- Scenario 1 — Sort Chosen Before Searching Gets Dropped: UI and API — [UI tests](../tests/Scenario-1-UI.test-sorting.spec.ts), [API tests](../tests/Scenario-1-API.test-sorting.spec.ts).
- Scenario 2 — Category Filter Disappears When Running a Search: UI by hand — [defect report](defects.md) and [before](../Evidence/scenario-2-case-1-before.png)/[after](../Evidence/scenario-2-case-1-after.png) screenshots.
- Scenario 4 — Short Search Queries: API — [API tests](../tests/Scenario-4-API.test-short-query.spec.ts).

## Results Against the Release Criteria

**Met:**

- Scenario 1 — Sort Chosen Before Searching Gets Dropped: API positive and boundary tests pass — [API tests](../tests/Scenario-1-API.test-sorting.spec.ts).
- Scenario 4 — Short Search Queries: API tests pass — [API tests](../tests/Scenario-4-API.test-short-query.spec.ts).
- The 1–2-character UI/API difference is documented in the [test plan](test_plan.md).

**Not met:**

- The sort is dropped after a search — [defect report](defects.md), the failing [UI test](../tests/Scenario-1-UI.test-sorting.spec.ts), and the [screenshot](../Evidence/unsortted-hammers.png).
- The category filter is lost during a search — [defect report](defects.md) and [before](../Evidence/scenario-2-case-1-before.png)/[after](../Evidence/scenario-2-case-1-after.png) screenshots.
- An invalid sort returns `500` instead of `404` — [defect report](defects.md), the [API test](../tests/Scenario-1-API.test-sorting.spec.ts), and the [screenshot](../Evidence/error-500.png).
- Not all 4 sections pass — the [defect report](defects.md) and [test plan](test_plan.md) show Scenario 1 failures and skipped cases in Scenarios 2 and 3.
- Pagination params are still unclear — the [test plan](test_plan.md) lists pagination as out of scope.

**Not enough evidence:**

- Scenario 3 — Price Range Resets: UI and API tests were skipped — [test plan](test_plan.md).
- Scenario 4 — Short Search Queries: UI tests were skipped — [test plan](test_plan.md).

## Not Tested

- **Scenario 2 — Category Filter Disappears When Running a Search:** API tests — [test plan](test_plan.md).
- **Scenario 3 — Price Range Resets:** UI and API tests — [test plan](test_plan.md).
- **Scenario 4 — Short Search Queries:** UI tests — [test plan](test_plan.md).
- **Pagination:** `page=` behaviour, out of scope until clarified — [test plan](test_plan.md).
- **Browsers other than Chromium:** only Chromium is configured — [test plan](test_plan.md) and [Playwright config](../playwright.config.ts).

## Biggest Remaining Risk

The confirmed sort and category-filter bugs mean shoppers can silently get wrong or unfiltered results — [defect report](defects.md). The biggest unknown is the price range, which was never tested to know its exact behaviour — the [test plan](test_plan.md) shows Scenario 3 was skipped.

## What Would Change My Mind

Fixing the sort and category bugs with passing Scenario 1 tests, re-testing Scenario 2 by hand, and covering Scenario 3 (price range) and Scenario 4 UI cases — all tracked in the [test plan](test_plan.md) and [defect report](defects.md). Then I'd re-evaluate and likely move to **Ship with known risks** (accepting the documented short-query difference) or **Ship** under the [release criteria](test_plan.md).
