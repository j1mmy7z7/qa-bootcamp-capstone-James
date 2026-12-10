# AI Log

## prompt 
Can you read my test plan and check for anomalies? Everything from the scope to the risk table should inform any data added later to the project from the test onwards.

→ I did paste the whole test.md file which I would not paste here

## What I changed (accepted)

- I updated Section 2 with real price examples (Claw Hammer 13.41, Sledgehammer 17.75, Court Hammer 18.63) instead of the unclear “hammer priced at 51”.
- I clarified Section 3: fixed the “sort before search” risk and replaced the weak negative case with clear negative cases.
- I removed exact API routes/query syntax from test steps and used plain action wording.
- I replaced the unclear “mechanical” example with “saw” (Wood Saw in Hand Saw, Circular Saw in Saw).
- I reworded a lot of the tests to avoid sounding vague. Although some tests are multiple tests inside, like sort, which has many options, I decided to keep them as one test (would wait on feedback from the trainer)
- The case for missing API test: should test the APi test and bunch them together with the UI test.

## What I refused (did not accept)

- I refused live-site checking and told the AI to work from my assumptions.
- I refused keeping the slider-overlap case as a UI test because the UI was fine; I had that case removed.
- I refused unclear/extra wording and pushed for simpler, direct test wording.


# AI Usage Log: Playwright Sort Tests

**Tool:** Claude

**Project:** practicesoftwaretesting.com

**Scope:** Debugging and cleaning up Playwright sort tests and the `SortUIActions` page object.

## 1. Context Provided to the AI

I provided Claude with the following materials to help investigate the test failures and review the implementation:

- Existing Playwright test code for the sorting scenarios.
- The `SortUIActions` page object, including its locators and methods.
- Full Playwright error output from failed test runs.
- The `error-context.md` browser snapshot.
- Rendered HTML of the product list before and after resetting the search.
- Console logs showing the product values captured before and after changing the sort option.
- Observations about the page re-rendering whenever a new sort option was selected.

I also explained my implementation preferences:

- Retain my existing test structure.
- Avoid unnecessary helper methods and duplicate locators.
- Rely on Playwright's default waiting mechanisms.
- Avoid explicit timeouts and `expect.poll`.
- Avoid hardcoded expected product values.
- Prefer checking visible UI behaviour rather than waiting for network responses.

## 2. Prompts Used, AI Responses and Decisions

### 2.1 Debugging the Initial Product List

**Prompt:**

"Can we print the before to determine what it was?"

**AI response:** Suggested logging the product list captured before changing the sort option to establish what the test was reading.

**What I accepted:**
- Logging the captured product values to investigate the failure.

**What I rejected:**
- Nothing.

**Outcome:** The logs showed that the test captured Combination Pliers instead of a hammer because the search results had not finished loading.

### 2.2 Investigating Page Re-rendering

**Prompt:**

"Page rerenders when we select a new option, that is the catch."

**AI response:** Identified page re-rendering as the reason the test could capture outdated product results.

**What I accepted:**
- The need to account for page re-rendering before reading updated products.
- Waiting for actual search results using `toContainText(/hammer/i)` before capturing the initial state.

**What I rejected:**
- Explicit timeouts.
- `expect.poll`.
- Waiting for network responses.

**Outcome:** Established that the test was reading products before the updated UI had finished rendering.

### 2.3 Reviewing Locator Reliability

**Prompt:**

"Are we using the correct locators here?"

**AI response:** Suggested filtering product links using `product-price` instead of relying on a `data-test` prefix match.

**What I accepted:**
- Using one `pageProduct` locator to identify product links containing prices.

**What I rejected:**
- Introducing a separate `productPrice` locator because the existing locator already covered the required elements.

**Outcome:** Simplified locator usage and improved consistency across the tests.

### 2.4 Moving Locator Logic into the Page Object

**Prompt:**

"Locator logic should be moved to the page object."

**AI response:** Suggested moving locator definitions and UI operations into `SortUIActions`.

**What I accepted:**
- Moving locator definitions into the page object.
- Defining locators as readonly properties.
- Moving price extraction into `returnSearchPrices()`.

**What I rejected:**
- Large rewrites that introduced unnecessary helper methods or changed my existing structure.

**Outcome:** Improved separation between test logic and page interactions while retaining my existing implementation structure.

### 2.5 Identifying Repetitive Methods

**Prompt:**

"Which part is repetitive?"

**AI response:** Identified four overlapping methods that performed similar operations.

**What I accepted:**
- Consolidating the methods into `getAllProducts()` and `returnSearchPrices()`.
- Removing duplicate methods and unused locators.

**What I rejected:**
- Additional helper methods that were not necessary for the implementation.

**Outcome:** Reduced duplication and simplified the page object.

### 2.6 Cleaning Up the Page Object

**Prompt:**

"Give me my object with the cleanup."

**AI response:** Provided a cleaned-up version of the `SortUIActions` page object.

**What I accepted:**
- Removing unused locators.
- Removing duplicate methods.
- Retaining the reusable `pageProduct` locator.
- Keeping price extraction within the page object.

**What I rejected:**
- Unnecessary structural changes and additional helper methods.

**Outcome:** Obtained a cleaner page object while retaining my preferred structure.

### 2.7 Understanding `test.fail` Behaviour

**Prompt:**

"Why did one `test.fail` test pass and another failed?"

**AI response:** Explained that `test.fail` handles assertion failures but does not automatically treat timeouts as expected failures.

**What I accepted:**
- The explanation of how `test.fail` handles expected failures and why a timeout can produce a different outcome.

**What I rejected:**
- Nothing.

**Outcome:** Better understood the different outcomes when running tests marked with `test.fail`.

## 3. Overall Outcome

Claude helped identify asynchronous test issues, investigate page re-rendering, improve locator reliability and simplify the page object.

I provided the existing test code, page object, error output, browser snapshots, rendered HTML and observations from test execution.

I evaluated the suggestions rather than accepting every proposed change. I retained my existing implementation structure and rejected changes that introduced unnecessary complexity, explicit timeouts, polling, hardcoded values or network-dependent waits.

The main unresolved issue is finding a reliable way to determine when sorting has finished within those constraints.
