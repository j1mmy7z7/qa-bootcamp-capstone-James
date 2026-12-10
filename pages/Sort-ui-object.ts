import { expect, type Locator, type Page } from '@playwright/test';

export class SortUIActions {
  readonly page: Page;
  readonly search: Locator;
  readonly searchBtn: Locator;
  readonly searchReset: Locator;
  readonly sort: Locator;
  readonly pageProduct: Locator;

  constructor(page: Page) {
    this.page = page;
    this.search = page.getByRole('textbox', { name: 'Search' });
    this.searchBtn = page.getByRole('button', { name: 'Search' });
    this.sort = page.getByRole('combobox', { name: 'sort' });
    this.searchReset = page.getByRole('button', { name: 'X' });
    this.pageProduct = page.getByRole('link').filter({
      has: page.locator('[data-test="product-price"]')
    });
  }

  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com');
  }

  async selectLowToHigh() {
    await this.sort.selectOption('price,asc');
  }

  async isLowToHighSelected() {
    await expect(this.sort).toHaveValue('price,asc');
  }

  async selectHighToLow() {
    await this.sort.selectOption('price,desc');
  }

  async isHighToLowSelected() {
    await expect(this.sort).toHaveValue('price,desc');
  }

  async resetSearch() {
    await this.searchReset.click();
  }

  async searchForItem(item: string = "hammer") {
    await this.search.fill(item);
    await this.searchBtn.click();
  }

  async getAllProducts() {
    await expect(this.pageProduct.first()).toBeVisible();
    return this.pageProduct.all();
  }

  async returnSearchPrices() {
    const products = await this.getAllProducts();
    expect(products.length).toBeGreaterThan(0);

    return Promise.all(
      products.map(async product => {
        const priceText = await product.locator('[data-test="product-price"]').innerText();
        return Number(priceText.replace('$', ''));
      })
    );
  }
}
