# Defects

## DEF-001 — Category filter lost after search (Scenario 2, Positive)
- Severity: High
- Area: UI search/filter
- Steps:
  1. Select the Hand Tools category.
  2. Search for "hammer".
- Expected: Only Hand Tools hammers are shown and the Hand Tools category remains selected.
- Actual: Hammer results were shown, but the Hand Tools category was deselected after the search.
- Evidence:
  - ![Scenario 2 Case 1 Before](../Evidence/scenario-2-case-1-before.png)
  - ![Scenario 2 Case 1 After](../Evidence/scenario-2-case-1-after.png)

## DEF-002 — Category filter not applied to search results (Scenario 2, Negative)
- Severity: High
- Area: UI search/filter
- Steps:
  1. Select the Hand Saw category.
  2. Search for "saw".
- Expected: Only Wood Saw (12.18) is shown; Circular Saw (80.19) is not shown; Hand Saw remains selected.
- Actual: Circular Saw was visible in the search results while Hand Saw was selected.
- Evidence:
  - ![Scenario 2 Case 2 Before](../Evidence/scenario-2-case-2-before.png)
  - ![Scenario 2 Case 2 After](../Evidence/scenario-2-case-2-after.png)

## DEF-003 — Category filter does not constrain results (Scenario 2, Boundary)
- Severity: High
- Area: UI search/filter
- Steps:
  1. Select a category (confirm exact category used during the run).
  2. Run the search/filter action used during the run (confirm exact term).
- Expected: Results stay constrained to the selected category; when no match exists in that category, show "no results found".
- Actual: Other wood products were visible, indicating the category filter did not constrain results.
- Evidence:
  - ![Scenario 2 Case 3 Before](../Evidence/scenario-2-case-3-before.png)
  - ![Scenario 2 Case 3 After](../Evidence/scenario-2-case-3-after.png)
