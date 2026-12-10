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


  const prices = await Promise.all(
    products.map(async product => {
      const priceText = await product.locator('[data-test="product-price"]').innerText();
      return Number(priceText.replace('$', ''));
    })
  );

  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
