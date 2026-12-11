import { test, expect } from '@playwright/test';
import { SortUIActions } from '../pages/Sort-ui-object';

test('Scenarion 1. --positive should sort search results from low to high', async ({ page }) => {
  test.fail(true, 'The page does not sort the page when we receive search results when a sort option is active')
  const sortUI = new SortUIActions(page);

  await sortUI.goto();
  await expect(sortUI.sort).toBeVisible();
  await sortUI.selectLowToHigh();

  await sortUI.searchForItem('hammer');
  await expect(sortUI.pageProduct.first()).toContainText(/hammer/i);
  await sortUI.isLowToHighSelected();

  const prices = await sortUI.returnSearchPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('Scenario 1. -- negative should sort products after we reset from search', async ({ page }) => {
  test.fail(true, 'The page does not sort the page after resetting the page after a search when a sort option is selected')
  const sortUI = new SortUIActions(page);

  await sortUI.goto();
  await expect(sortUI.sort).toBeVisible();
  await sortUI.selectLowToHigh();

  await sortUI.searchForItem('hammer');
  await expect(sortUI.pageProduct.first()).toContainText(/hammer/i);
  const results = await sortUI.getAllProducts();
  await sortUI.isLowToHighSelected();

  await sortUI.resetSearch();
  await expect(sortUI.pageProduct).not.toHaveCount(results.length);
  await sortUI.isLowToHighSelected();

  const prices = await sortUI.returnSearchPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('Scenario 1 -- boundary should reorder filtered products when changing sort option', async ({ page }) => {
  test.fixme(true, 'Synchronization issue between the UI re-ordering the products and test using the old order, fixed timeout waits for the DOM to reorder but its not reliable ');
  const sortUI = new SortUIActions(page);

  await sortUI.goto();
  await sortUI.selectLowToHigh();

  await sortUI.searchForItem('hammer');
  await expect(sortUI.pageProduct.first()).toContainText(/hammer/i);
  await sortUI.isLowToHighSelected();

  // get the first search result and hold on to it
  await sortUI.selectHighToLow();
  await sortUI.isHighToLowSelected();

  await page.waitForTimeout(500);

  const prices = await sortUI.returnSearchPrices();
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});
