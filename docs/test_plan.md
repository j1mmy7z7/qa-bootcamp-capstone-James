
 # Scope

 ### In Scope (Will Test)

- **Sort and filter persistence across search flows (High Likelihood / Medium Impact):** Test search-first vs. filter/sort-first flows in the UI and API to confirm that selected sort orders carry into search results and behave consistently.
- **Category & price range persistence on search (High Likelihood / Medium Impact):** Verify that active category and price range filters remain applied when a user runs a search, and confirm price bounds apply immediately.
- **Short search queries (1–2 characters) in the UI (Medium Likelihood / Medium Impact):** Verify UI behaviour for 1–2-character queries against the API, which matches part of a product name anywhere in the name.

### Out of Scope (Will Not Test)

- **Search pagination via `page=` (low Likelihood / Low Impact):** Deferred until the product manager clarifies how `page=` and page sizes should work across the API and UI.

### Product Manager Answers (Confirmed)

- **Combined search, category and price filters:** Confirmed — search, category and price filters can be combined; all of them apply together. Sorting therefore also applies to search results.
- **Category persistence on search:** Confirmed — the active category stays applied and combines with the search.
- **Price range on search:** Confirmed — the price range combines with search and applies to the results, whether set before or after searching.
- **Partial search matching:** Confirmed — search matches part of a product name, anywhere in the name. A 2-character query can match any item, but the UI blocks 1–2-character queries.
- **Pagination (`page=`):** Still to check with the product manager.

Risk table

| **Risk** | **Likelihood** | **Impact** | **Why** | **A test idea** |
| --- | --- | --- | --- | --- |
| Sort chosen before searching is dropped when the search runs | High | Medium | Shoppers who pick a sort order first expect that rule to carry into their search results, but the search drops or ignores it | Choose a sort order first, submit a search query, and check that the result order still matches |
| Category filter chosen before searching is dropped when the search runs | High | Medium | Shoppers lose their narrowed category scope mid-browse and see unrelated items across the whole catalogue | Select a category, enter a search query, and verify whether the chosen category stays active and filters the returned items |
| Price range filter resets or applies late during search | High | Medium | Shoppers can get results outside their budget or see price limits applied only after an extra step | Set a price range, run a search, and verify the price bounds apply immediately without unexpected resets |
| UI blocks 1–2-character queries while the API matches them anywhere in the name | Medium | Medium | Partial matching means a 2-character query can match many items, so blocking it in the UI hides results the API returns | Try a 1–2 character query in the UI and compare it with what the API returns for the same query |
| API supports `page=` without clear search pagination controls in the UI | low | Low | Users browsing search results in the UI may not see or navigate pages consistently with the API's `page=` parameter | Ask the API for the next page of results and compare it with what I can reach in the UI |

# 1. Sort Chosen Before Searching Gets Dropped
- UI tests are automated for the positive and negative cases. The boundary test is skipped (`test.fixme`) because of a synchronization issue.

## UI Tests

### Positive Case: Sort Stays After Search

Scenario: Pick "Price: Low to High", then search "pliers".

Expected result: Pliers are ordered from lowest to highest price, and the sort still says "Price: Low to High".

Source: Product manager confirmed — sorting works with search results.

### Negative Case: Sort Is Not Reset After Search

Scenario: Pick "Price: Low to High", search for any product, then clear the search box.

Expected result: The sort still says "Price: Low to High" and I can see it applied to the full list. It should not jump back to the default sort.

Source: Product manager confirmed — sorting works with search results.

### Boundary Case: Search for products and reset the sort

Scenario: Pick a price sort, search for a product, then change the sort.

Expected result: The products should be re-ordered with the new sort option selected.

Source: Product manager confirmed — sorting works with search results.

## API Tests

- API tests for this scenario are automated.

### Positive Case: Sort Products by Price

Scenario: Retrieve all products sorted by price from lowest to highest.

Expected result: Status 200, and prices go up from lowest to highest.

Source: API documentation.

### Negative Case: Invalid Sort Field

Scenario: Retrieve products using a sort field that does not exist.

Expected result: Verify that the API handles the invalid sort field without returning a 500 error. Check the documentation to confirm the expected response and default ordering.

Source: API documentation.

### Boundary Case: Sort Products With One Result

Scenario: Retrieve products using a category filter that matches exactly one product, sorted low to high, then high to low.

Expected result: Exactly one result, and it is the same product in both responses.

Source: API documentation.

Note: You need a category containing exactly one product for this test.
---

# 2. Category Filter Disappears When Running a Search

- This scenario was tested manually. Evidence is attached below.

## UI Tests

### Positive Case: Category Filter Persists During Search

Scenario: Select the Hand Tools category, then search for "hammer".

Expected result: Only Hand Tools hammers appear. The category section stays visible, and Hand Tools remains selected.

Source: Product manager confirmed — search, category and price filters can be combined; all apply together.

Result: FAIL. Hammer results were shown, but the Hand Tools category was deselected after the search.
Evidence:
![Before - Hand Tools selected and hammer search entered](../Evidence/scenario-2-case-1-before.png)
![After - hammer results shown but Hand Tools deselected](../Evidence/scenario-2-case-1-after.png)

### Negative Case: Search Results Include Products From Another Category

Scenario: Select the Hand Saw category, then search for "saw". (Wood Saw, 12.18, is in Hand Saw; Circular Saw, 80.19, is in Saw.)

Expected result: Only Wood Saw appears. Circular Saw does not appear, and the Hand Saw category stays selected.

Source: Product manager confirmed — search, category and price filters can be combined; all apply together.

Result: FAIL. Circular Saw was visible in the results even though Hand Saw was the selected category.
Evidence:
![Before - Hand Saw category selected](../Evidence/scenario-2-case-2-before.png)
![After - Circular Saw visible in search results](../Evidence/scenario-2-case-2-after.png)

### Boundary Case: Search Returns No Results Within Selected Category

Scenario: Select a category containing exactly one product, then search for a term that matches nothing in that category.

Expected result: A "no results found" message appears. The category stays selected, and the user can switch or clear it without restarting the search.

Source: Product manager confirmed — search, category and price filters can be combined; all apply together.

Result: FAIL. Products outside the intended category constraint were visible (other wood products shown), so the category filter did not constrain results.
Evidence:
![Before - category selected before search/filter action](../Evidence/scenario-2-case-3-before.png)
![After - other wood products visible](../Evidence/scenario-2-case-3-after.png)
Note: Confirm the exact category and search term used for this boundary run; the observed behavior indicates a filter leak.

## API Tests

- API tests for this scenario were skipped.

### Positive Case: Filter Products by Category

Scenario: Send a products request with the Hand Tools category applied.

Expected result: Status 200. Every product returned belongs to Hand Tools. The number of products matches the Hand Tools products in the test data.

Source: API documentation.

### Negative Case: Product Does Not Belong to Selected Category

Scenario: Send a products request with the Power Tools category applied, and look for a Hand Tools product such as a hammer.

Expected result: Status 200. The hammer does not appear in the results. No product from another category is returned.

Source: API documentation.

### Boundary Case: Category Does Not Exist

Scenario: Send a products request with a category that does not exist.

Expected result: An empty list or a 4xx error. The API must not return the full unfiltered catalogue.

Source: API documentation.

---

# 3. Price Range Resets

- UI tests for this scenario were skipped.

## UI Tests

### Positive Case: Price Range Stays After Search

Scenario: Set the slider to 1–15, then search "hammer".

Expected result: Only hammers between 1 and 15 show up. Claw Hammer (13.41) is there. Sledgehammer (17.75) and Court Hammer (18.63) are not. The slider still says 1–15, and I don't have to press anything else.

Source: Product manager confirmed — search, category and price filters can be combined; all apply together.

### Negative Case: Price Filter Hides Everything

Scenario: Set the slider to 1–10, then search "sledgehammer" (17.75).

Expected result: I see a "no results found" message. Nothing over 10 should show up. The filter stays at 1–10, and I can widen it without typing the search again.

Source: Product manager confirmed — search, category and price filters can be combined; all apply together.

## API Tests

- API tests for this scenario were skipped.

### Positive Case: Search With a Price Range

Scenario: Search for hammers with a price range of 1 to 15.

Expected result: Status 200. All prices are between 1 and 15. Sledgehammer and Court Hammer are not in the list.

Source: API documentation.

### Negative Case: Bad Price Range

Scenario: Run three searches: one where the minimum price is higher than the maximum, one with a negative minimum, and one with a minimum that is not a number.

Expected result: Status 422 with an error message for each. It should not return a 500, and it should not ignore the filter and return everything.

Source: API documentation.

### Boundary Case: Price Ends Are Included

Scenario: Search with a range of 13.41 to 18.63, then 13.42 to 18.62, then 13.41 to 13.41.

Expected result: 13.41 and 18.63 are included. 13.42–18.62 leaves both out. 13.41–13.41 returns only items that cost exactly 13.41.

Source: API documentation.

---

# 4. Short Search Queries

- UI tests for this scenario were skipped.

## UI Tests

### Positive Case: Three-Character Query Is Allowed

Scenario: Enter a 3-character query that matches part of a product name, such as a short word in "pliers".

Expected result: The search runs and returns products whose names contain the query. The UI does not block the query.

Source: Product manager confirmed — search matches part of a name, anywhere in the name.

### Negative Case: One-Character Query Is Blocked

Scenario: Enter a single-character query in the search box.

Expected result: The UI blocks the search or shows a validation message. It must not silently return unrelated results.

Source: Product manager confirmed — the UI blocks 1–2-character queries.

### Boundary Case: Two-Character Query Is Blocked in the UI

Scenario: Enter a 2-character query that the API accepts, such as a pair of letters that appears in several product names.

Expected result: The UI blocks the search even though the same query returns matches from the API. This is the documented UI/API inconsistency to flag.

Source: Product manager confirmed — a 2-character query can match any item, but the UI blocks it.

## API Tests

- API tests for this scenario are automated.

### Positive Case: Two-Character Query Matches Anywhere in the Name

Scenario: Send a search request with a 2-character query that appears in the middle of a product name, not just at the start.

Expected result: Status 200. Results include products where the query appears anywhere in the name, not only at the start.

Source: Product manager confirmed — search matches part of a name, anywhere in the name.

### Negative Case: One-Character Query Matches Broadly

Scenario: Send a search request with a single-character query.

Expected result: Status 200 with all products whose names contain that character. The API must not reject the query that the UI blocks.

Source: API documentation.

### Boundary Case: No Search Query

Scenario: Send a search request with no query.

Expected result: Status 200 with an empty list, not an error and not the full catalogue.

Source: API documentation.

---

# Test Data and Environment

## Where I Test

| Where | What | Why |
|---|---|---|
| My laptop | Live staging site and API | Writing and running tests |
| CI | Same live staging site and API | Runs on GitHub Actions |

- I use Playwright for both the UI tests and the API tests.
- I only test on Chromium because that is what the config has.
- I only read data (search, filter, sort). I don't add or delete anything, so I don't need cleanup.
- The live staging site is shared, so other testers may add strange products. I will check "every result matches the filter" instead of counting exact totals.
- I will move through results with normal page navigation, not a custom page size
## Test Data I Need

| ID | Item | Example | Applies To |
|---|---|---|---|
| F1 | Category with a few products | Hand Tools (contains hammers) | Section 2 |
| F2 | Prices I can trust | Claw Hammer 13.41, Sledgehammer 17.75, Court Hammer 18.63 | Section 3 |
| F3 | Category with one product | (find one) | Section 2 boundary |
| F4 | A word in more than one category | "saw" (Wood Saw in Hand Saw, Circular Saw in Saw) | Section 2 negative |
| F5 | A word with several prices | "pliers" (9.17–48.41) | Section 1 |
| F6 | A word with one result | (find one) | Section 1 boundary |
| F7 | A word with no results in a category | (find one) | Sections 2 and 3 |
| F8 | Bad inputs | Min higher than max, negative, not a number, bad sort, fake category | Negative tests |
| F9 | Two-character query that matches several names | A pair of letters appearing in more than one product name | Section 4 |

Equal-bound and inverted-range cases (13.41–13.41, 150→50) are API-only because the UI slider will not let the handles cross.

I will get the category and product IDs from the API at the start of the test run and save them, so I don't hardcode IDs that may change.

---

# Release Criteria

## I Would Hold the Release If...
- The category filter disappears when a search runs.
- The sort chosen before a search is dropped, ignored, or reset by the search.
- The UI blocking of 1–2-character queries hides results the API can return, without an agreed rule.
- If any API test fails or key params are not understood.
- If the API and UI show varying results or functionality, like the search endpoint requiring page params and the UI not giving an option.
- If the results returned cannot be determined to be correct like search results returning results with page-1 meaning we do not know if there are pages.

## I Would Release When...

- The category filter stays applied after a search.
- The price range stays applied and applies immediately after a search.
- The sort stays applied after a search.
- The UI and API agree (or the difference is documented and accepted) on 1–2-character search queries.
- The tests written for this site (all 4 API and UI test sections) pass.
- The API params are clarified and results are returned as expected.
