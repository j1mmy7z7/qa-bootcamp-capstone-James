import { test, expect } from '@playwright/test';
import { SortUIActions } from '../pages/Sort-ui-object';

test.fail('should sort products from high to low', async ({ page }) => {

  const sortUI = new SortUIActions(page);

  await sortUI.goto();
  // check if sort section is visible
  await expect(sortUI.sort).toBeVisible()
  await sortUI.selectLowToHigh();

  await sortUI.searchForItem("hammer");

  const products = await sortUI.returnSearchItems();
  expect(products.length).toBeGreaterThan(0)

  await sortUI.isLowToHighSelected();
  const prices = await sortUI.returnSearchPrices();

  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});


test.fail('should sort products after we reset from search', async ({ page }) => {
  const sortUI = new SortUIActions(page);

  await sortUI.goto();
  // check if sort section is visible
  await expect(sortUI.sort).toBeVisible()
  await sortUI.selectLowToHigh();

  await sortUI.searchForItem("hammer");

  const results = await sortUI.returnSearchItems();
  expect(results.length).toBeGreaterThan(0)

  await sortUI.isLowToHighSelected();
  await sortUI.resetSearch()

  await expect(sortUI.pageProduct).not.toHaveCount(results.length);

  await sortUI.isLowToHighSelected();

  const prices = await sortUI.returnSearchProductPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});


test.fail('should reorder filtered products when changing sort option', async ({ page }) => {
  const sortUI = new SortUIActions(page);

  await sortUI.goto();

  await sortUI.selectLowToHigh();
  await sortUI.searchForItem('hammer');
  await sortUI.isLowToHighSelected();

  // get the first return item and hold on to it
  const firstBefore = await sortUI.pageProduct.first().innerText();

  await sortUI.selectHighToLow();
  await sortUI.isHighToLowSelected();
  await expect(sortUI.pageProduct.first()).not.toHaveText(firstBefore);

  const prices = await sortUI.returnSearchPrices();

  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});
