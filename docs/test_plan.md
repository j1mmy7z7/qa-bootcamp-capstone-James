
 # Scope

 ### In Scope (Will Test)

- **Category & price range persistence on search (High Likelihood / Medium Impact):** Verify whether active category and price range filters remain applied or reset when a user runs a search, and confirm price bounds apply immediately.
- **Sort and filter persistence across search flows (Medium Likelihood / Medium Impact):** Test search-first vs. filter/sort-first flows in the UI and API to check that selected sort orders and filters behave consistently.

### Out of Scope (Will Not Test)

- **Short search queries (1–2 characters) in the UI (low Likelihood / Low Impact):** Deferred until the product manager clarifies whether blocking queries of two characters or fewer in the UI is intentional.
- **Search pagination via `page=` (low Likelihood / Low Impact):** Deferred until the product manager clarifies how `page=` and page sizes should work across the API and UI.

### Assumptions (To Check Against Product Manager Answers)

- **Filter, sort and category persistence:** Active category filters, price range filters, and sort orders should stay applied across search actions rather than resetting or being ignored.
- **Short search queries:** The UI should allow 1–2-character search queries to align with the API's search behaviour unless there is an intentional rule blocking them.
- **Pagination (`page=`):** Search results should support consistent page navigation and page size behavior between the API and UI rather than leaving results unpaginated or ambiguous.

Risk table

| **Risk** | **Likelihood** | **Impact** | **Why** | **A test idea** |
| --- | --- | --- | --- | --- |
| Category filter disappears when running a search | High | Medium | Shoppers lose their narrowed category scope mid-browse and see unrelated items across the whole catalogue | Select a category, enter a search query, and verify whether the chosen category stays active and filters the returned items |
| Price range filter resets or applies late during search | High | Medium | Shoppers can get results outside their budget or see price limits applied only after an extra step | Set a price range, run a search, and verify the price bounds apply immediately without unexpected resets |
| Sort or filter chosen before searching is dropped when the search runs | Medium | Medium | Shoppers who pick a sort order or filter first expect that rule to carry into their search results | Choose a sort order or filter first, submit a search query, and check that the result order and filter match |
| UI blocks queries of two characters or fewer while the API accepts them | low | Low | Short product codes or abbreviations behave inconsistently between the web UI and the API | Try a 1–2 character query in the UI and compare it with what the API returns for the same query |
| API supports `page=` without clear search pagination controls in the UI | low | Low | Users browsing search results in the UI may not see or navigate pages consistently with the API's `page=` parameter | Ask the API for the next page of results and compare it with what I can reach in the UI |

# 1. Category Filter Disappears When Running a Search

## UI Tests

### Positive Case: Category Filter Persists During Search

Scenario: Select the category Hand Tools, then search for "hammer".

Expected result: Only Hand Tools hammers appear. The category section stays visible, and Hand Tools remains selected.

Source: An assumption (the category filter should stay applied during search).

### Negative Case: Search Results Include Products From Another Category

Scenario: Select the Hand Saw category, then search for "saw", a word that also exists in the Saw category. Wood Saw (12.18) is in Hand Saw, and Circular Saw (80.19) is in Saw.

Expected result: Only Wood Saw appears. Circular Saw does not, and the Hand Saw category stays selected.

Source: An assumption (the category filter should keep restricting search results).

### Boundary Case: Search Returns No Results Within Selected Category

Scenario: Select a category containing exactly one product, then search for a term that matches nothing in that category.

Expected result: A "no results found" message appears. The category stays selected, and the user can switch or clear it without restarting the search.

Source: An assumption (category controls remain usable after a search).

## API Tests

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

# 2. Price Range Resets

## UI Tests

### Positive Case: Price Range Stays After Search

Scenario: Set the slider to 1–15, then search "hammer".

Expected result: Only hammers between 1 and 15 show up. Claw Hammer (13.41) is there. Sledgehammer (17.75) and Court Hammer (18.63) are not. The slider still says 1–15, and I don't have to press anything else.

Source: I assumed the price range should apply right away and stay after a search.

### Negative Case: Price Filter Hides Everything

Scenario: Set the slider to 1–10, then search "sledgehammer" (17.75).

Expected result: I see a "no results found" message. Nothing over 10 should show up. The filter stays at 1–10, and I can widen it without typing the search again.

Source: I assumed results outside the price range must never show.

## API Tests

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

# 3. Sort Chosen Before Searching Gets Dropped

## UI Tests

### Positive Case: Sort Stays After Search

Scenario: Pick "Price: Low to High", then search "pliers".

Expected result: Pliers are ordered from lowest to highest price, and the sort still says "Price: Low to High".

Source: I assumed a sort chosen before searching should stay.

### Negative Case: Sort Is Not Reset After an Empty Search

Scenario: Pick "Price: Low to High", search for something with no results, then clear the search box.

Expected result: The sort still says "Price: Low to High" and I can see it applied to the full list. It should not jump back to the default sort.

Source: I assumed the sort setting survives an empty result.

### Boundary Case: Search Returns Exactly One Product

Scenario: Pick a price sort, search for a term that matches exactly one product, then change the sort.

Expected result: The single product shows with the sort and search term still applied. After I change the sort, the search term is still there.

Source: I assumed the state stays consistent when the results change.

## API Tests

### Positive Case: Search With Price Sort

Scenario: Search for pliers sorted by price from low to high.

Expected result: Status 200, and prices go up from lowest to highest.

Source: API documentation.

### Negative Case: Invalid Sort Field

Scenario: Search for pliers with a sort field that does not exist.

Expected result: Status 200 with the default order, and no 500. I will check the docs to confirm the default order.

Source: API documentation.

### Boundary Case: Sort Search With One Result

Scenario: Search for a term that matches one product, sorted low to high, then high to low.

Expected result: Exactly one result, and it is the same product both times.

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
| F1 | Category with a few products | Hand Tools (contains hammers) | Section 1 |
| F2 | Prices I can trust | Claw Hammer 13.41, Sledgehammer 17.75, Court Hammer 18.63 | Section 2 |
| F3 | Category with one product | (find one) | Section 1 boundary |
| F4 | A word in more than one category | "saw" (Wood Saw in Hand Saw, Circular Saw in Saw) | Section 1 negative |
| F5 | A word with several prices | "pliers" (9.17–48.41) | Section 3 |
| F6 | A word with one result | (find one) | Section 3 boundary |
| F7 | A word with no results in a category | (find one) | Sections 1 and 2 |
| F8 | Bad inputs | Min higher than max, negative, not a number, bad sort, fake category | Negative tests |

Equal-bound and inverted-range cases (13.41–13.41, 150→50) are API-only because the UI slider will not let the handles cross.

I will get the category and product IDs from the API at the start of the test run and save them, so I don't hardcode IDs that may change.

---

# Release Criteria

## I Would Hold the Release If...
- The category filter disappears when a search runs.
- The sort chosen before a search is dropped, ignored, or reset by the search.
- If any API test fails or key params are not understood.
- If the API and UI show varying results or functionality like the search endpoint requiring page params and the UI not giving a option
- If the resuls returned cannot be determined to be correct like search results returning results with page-1 meaning we do not know if there are pages.

## I Would Release When...

- The category filter stays applied after a search.
- The price range stays applied and applies immediately after a search.
- The sort stays applied after a search or reset by search (should be clearly clarified by the product manager).
- The Test written for this site (all 3 API and UI test ) pass.
- The API params are clairified and results returned as expected.
