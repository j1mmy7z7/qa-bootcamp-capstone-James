# Defects

## Defect: Scenario 1 UI — Positive: Sort Stays After Search
- **Where:** Product listing search/filter page, Toolshop UI
- **Environment:** Chromium on Linux, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com in Chromium and wait for the product grid to finish loading.
  2. Set the sort selector to **Price: Low to High**.
  3. Confirm the sort selector shows **Price: Low to High**.
  4. Search for `hammer` and wait for the search results to finish rendering.
  5. Confirm the results are hammers and read the price shown for each result.
  6. Check that the prices are in ascending order and the sort selector still shows **Price: Low to High**.
- **Expected:** Hammer results are ordered from lowest to highest price, and the sort still shows **Price: Low to High**. (source: Product manager confirmed sorting works with search results; docs/test_plan.md Section 1 positive case)
- **Actual:** Hammer results were shown while **Price: Low to High** was selected, but the prices were not in ascending order.
- **Evidence:** Search with sort selected: ![Hammer search with Price: Low to High selected](../Evidence/seach-for-hammer-with-sort.png) Results: ![Unsorted hammer results](../Evidence/unsortted-hammers.png)
- **Severity:** High — the chosen sort is not applied to search results, so users cannot order results by price.

## Defect: Scenario 1 UI — Negative: Sort Is Not Reset After Clearing a Search
- **Where:** Product listing search/filter page, Toolshop UI
- **Environment:** Chromium on Linux, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com in Chromium and wait for the product grid to finish loading.
  2. Set the sort selector to **Price: Low to High**.
  3. Search for `hammer` and wait for the search results to finish rendering.
  4. Record the number of result links and confirm the sort still shows **Price: Low to High**.
  5. Clear the search with the X button and wait for the full product list.
  6. Confirm the list count changed, the sort still shows **Price: Low to High**, and read the price for each result.
  7. Check that the full product list is ordered from lowest to highest price.
- **Expected:** After clearing the search, the sort still shows **Price: Low to High** and the full product list is ordered lowest to highest. (source: Product manager confirmed sorting works with search results; docs/test_plan.md Section 1 negative case)
- **Actual:** **Price: Low to High** remained selected after clearing the search, but the full product list was not ordered by price.
- **Evidence:** Hammer results with sort selected: ![Hammer search results with Price: Low to High](../Evidence/trace-showing-hammer-pick-with-sorting.png) After clearing search: ![Full list with Price: Low to High still selected](../Evidence/trace-showing-reset-to-normal-with-sort-on.png)
- **Severity:** High — the full catalogue ignores the selected sort after a search is cleared, so the visible order is wrong.

## Defect: Scenario 1 API — Negative: Invalid Sort Field
- **Where:** API endpoint `GET /products`, https://api.practicesoftwaretesting.com/products
- **Environment:** Playwright APIRequestContext (no browser), 10 December 2026, https://api.practicesoftwaretesting.com
- **Steps to repeat:**
  1. Send `GET https://api.practicesoftwaretesting.com/products?sort=invalid,asc`.
  2. Read the HTTP status code and response body.
  3. Compare the response with the documented `GET /products` responses: 200, 404 and 405.
- **Expected:** The API rejects the invalid sort value with a documented 4xx client error rather than a server error. The test asserts 404, and 500 is not part of the `GET /products` contract. (source: API documentation for `GET /products`; docs/test_plan.md Section 1 negative case)
- **Actual:** The API returns `HTTP 500` with the body `{"message":"Something went wrong"}`.
- **Evidence:** ![HTTP 500 response from GET /products with invalid sort](../Evidence/error-500.png)
- **Severity:** High — the API returns an unhandled 500 for invalid input, and the test plan holds the release when any API test fails.

## Defect: Scenario 2 UI — Positive: Category Filter Persists During Search
- **Where:** Product listing search/filter page, Toolshop UI
- **Environment:** Chromium on Linux, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com in Chromium and wait for the product grid to finish loading.
  2. In the category filter, select **Hand Tools**.
  3. Confirm **Hand Tools** is the active category and that the product grid shows Hand Tools items.
  4. Type `hammer` into the search field and submit the search.
  5. Wait for the search results to finish rendering.
  6. Check whether **Hand Tools** remains selected and whether every visible product is a Hand Tools hammer.
- **Expected:** The search runs inside the selected Hand Tools category: only Hand Tools hammers are shown and **Hand Tools** remains selected. (source: Product manager confirmed search and category filters combine and both apply; docs/test_plan.md Section 2)
- **Actual:** Hammer results were shown, but the **Hand Tools** category was deselected after the search, so the category constraint was dropped.
- **Evidence:** Before: ![Hand Tools selected before search](../Evidence/scenario-2-case-1-before.png) After: ![Hammer results shown with Hand Tools deselected](../Evidence/scenario-2-case-1-after.png)
- **Severity:** High — the selected category is silently lost, so users see broader results than the category they chose.

## Defect: Scenario 2 UI — Negative: Search Results Include Products From Another Category
- **Where:** Product listing search/filter page, Toolshop UI
- **Environment:** Chromium on Linux, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com in Chromium and wait for the product grid to finish loading.
  2. In the category filter, select **Hand Saw**.
  3. Confirm **Hand Saw** is the active category and that Wood Saw (12.18) is listed as the Hand Saw product.
  4. Type `saw` into the search field and submit the search.
  5. Wait for the search results to finish rendering.
  6. Check each result's category: confirm Wood Saw (12.18) is shown, Circular Saw (80.19, category **Saw**) is absent, and **Hand Saw** remains selected.
- **Expected:** Only Wood Saw (12.18) is shown; Circular Saw (80.19) is not shown; **Hand Saw** remains selected. (source: Product manager confirmed search and category filters combine and both apply; docs/test_plan.md Section 2)
- **Actual:** Circular Saw (80.19) was visible in the search results while **Hand Saw** was selected.
- **Evidence:** Before: ![Hand Saw category selected](../Evidence/scenario-2-case-2-before.png) After: ![Circular Saw visible in search results](../Evidence/scenario-2-case-2-after.png)
- **Severity:** High — products from another category appear under the selected filter, so users cannot trust category filtering.

## Defect: Scenario 2 UI — Boundary: Search Returns No Results Within Selected Category
- **Where:** Product listing search/filter page, Toolshop UI
- **Environment:** Chromium on Linux, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com in Chromium and wait for the product grid to finish loading.
  2. In the category filter, select **Hand Saw**.
  3. Confirm **Hand Saw** is the active category and that Wood Saw (12.18) is the only product listed.
  4. Type `circular` into the search field and submit the search. This term matches Circular Saw (80.19), which belongs to the **Saw** category, not **Hand Saw**.
  5. Wait for the search results to finish rendering.
  6. Check whether a "no results found" message appears, whether **Hand Saw** remains selected, and whether any product from another category is visible.
- **Expected:** A "no results found" message appears because no Hand Saw product matches `circular`; **Hand Saw** remains selected and no other wood products are shown. (source: Product manager confirmed search and category filters combine and both apply; docs/test_plan.md Section 2 boundary case)
- **Actual:** Other wood products were visible, indicating the category filter did not constrain the results.
- **Evidence:** Before: ![Hand Saw category selected before search](../Evidence/scenario-2-case-3-before.png) After: ![Other wood products visible after search](../Evidence/scenario-2-case-3-after.png)
- **Severity:** High — the filter leaks products from other categories, so no-match searches return results outside the selected category.
