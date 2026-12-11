# Release Recommendation

**Hold.** The feature is not ready to release yet. The release criteria say to hold if the category filter disappears after a search, the selected sort is dropped, or any API test fails. All three happened.

## What Was Tested

- Scenario 1 — Sort Chosen Before Searching Gets Dropped: UI and API.
- Scenario 2 — Category Filter Disappears When Running a Search: UI by hand.
- Scenario 4 — Short Search Queries: API.

## Results Against the Release Criteria

**Met:**

- Scenario 1 — Sort Chosen Before Searching Gets Dropped: API positive and boundary tests pass.
- Scenario 4 — Short Search Queries: API tests pass.
- The 1–2-character UI/API difference is documented in the test plan.

**Not met:**

- The sort is dropped after a search.
- The category filter is lost during a search.
- An invalid sort returns `500` instead of `404`.
- Not all 4 sections pass.
- Pagination params are still unclear.

**Not enough evidence:**

- Scenario 3 — Price Range Resets: UI and API tests were skipped.
- Scenario 4 — Short Search Queries: UI tests were skipped.

## Not Tested

- **Scenario 2 — Category Filter Disappears When Running a Search:** API tests.
- **Scenario 3 — Price Range Resets:** UI and API tests.
- **Scenario 4 — Short Search Queries:** UI tests.
- **Pagination:** `page=` behaviour, out of scope until clarified.
- **Browsers other than Chromium:** only Chromium is configured.

## Biggest Remaining Risk

The confirmed sort and category-filter bugs mean shoppers can silently get wrong or unfiltered results. The biggest unknown is the price range, which was never tested to know its exact behaviour.

## What Would Change My Mind

Fixing the sort and category bugs with passing Scenario 1 tests, re-testing Scenario 2 by hand, and covering Scenario 3 (price range) and Scenario 4 UI cases. Then I'd re-evaluate and likely move to **Ship with known risks** (accepting the documented short-query difference) or **Ship**.
