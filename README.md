# QA Bootcamp Capstone — Toolshop Tests

Playwright tests for the Toolshop practice site (`practicesoftwaretesting.com`), covering UI and API behaviour.

## Prerequisite

- [Node.js](https://nodejs.org/) (LTS version)

## Run the Tests

Run these three commands from the project folder:

```bash
npm install
npx playwright install chromium
npm test
```

The site and API URLs default to the practice site, so `.env` is optional for local runs. Copy `.env.example` to `.env` only if you need different URLs.

## Run Individual Tests

Run one test file:

```bash
npx playwright test tests/Scenario-1-API.test-sorting.spec.ts
npx playwright test tests/Scenario-1-UI.test-sorting.spec.ts
npx playwright test tests/Scenario-4-API.test-short-query.spec.ts
```

## Run with Tracing

Turn tracing on for a run:

```bash
npx playwright test --trace on
npx playwright test tests/Scenario-4-API.test-short-query.spec.ts --trace on
```

Leave `--trace on` off for normal runs; use it when you need to debug a failure.

## Open a Trace

Each run saves the trace in `test-results/`, in a folder named after the test:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

Replace `<test-folder>` with the folder shown in the terminal. You can also open <https://trace.playwright.dev> and upload the `trace.zip` file.

## What the Suite Covers

- **Scenario 1 — Sort before search**
  - UI: positive and negative cases
  - API: positive, negative and boundary cases
- **Scenario 4 — Short search queries (API):** one-character, two-character and empty queries

## What It Doesn't Cover

- **Scenario 2 — Category filter:** tested by hand only; no automated tests.
- Scenario 2 API, Scenario 3 (UI and API), and Scenario 4 UI are skipped.
- Chromium only.
- No pagination testing, no login, and no create/update/delete (read-only tests).

## Known Defects (Expected Failures)

These tests use `test.fail`, so they pass while the bug is present:

- Scenario 1 UI: the chosen sort is dropped after a search.
- Scenario 1 UI: the sort is not applied after clearing a search.
- Scenario 1 API: an invalid sort field returns `500` instead of `404`.

The Scenario 1 UI boundary test is marked `test.fixme` (a synchronization issue), so it is skipped.

See `docs/defects.md` for the full list, including the manual Scenario 2 defects.

## Continuous Integration

GitHub Actions runs `npm test` on every push and pull request to `main` or `master`.
