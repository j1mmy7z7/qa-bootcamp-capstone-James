import { expect, type Locator, type Page } from '@playwright/test';

export class SortUIActions {
  readonly page: Page;
  readonly search: Locator;
  readonly searchBtn: Locator;
  readonly sort: Locator;
  readonly searchResults: Locator;


  constructor(page: Page) {
    this.page = page;
    this.search = page.getByRole('textbox', { name: 'Search' });
    this.searchBtn = page.getByRole('button', { name: 'Search' });
    this.sort = page.getByRole('combobox', { name: 'sort' });
    this.searchResults = page.locator('[data-test="search_completed"]');
  }

  async goto() {
      await this.page.goto('https://practicesoftwaretesting.com')
  }

  async selectLowToHigh() {
    await this.sort.selectOption('price,asc');
  }
  async isLowToHighSelected() {
    await expect(this.sort).toHaveValue('price,asc');
  }

  async searchForItem(item: string = "hammer") {
    await this.search.fill(item)
    await this.searchBtn.click()
  }

  async returnSearchItems() {
    const products = this.searchResults.getByRole('link');
    await expect(products.first()).toBeVisible();
    return products.all();
  }

}
