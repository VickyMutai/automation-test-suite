import { Page, Locator } from "@playwright/test";

export class ToolshopPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productTitles: Locator;
  readonly hammerCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    // ❌ BUG #2 (Stale Locator): Wrong data-test attribute causes TimeoutError
    this.searchInput = page.locator('[data-test="search-bar-input"]');
    this.searchButton = page.locator('[data-test="search-submit"]');

    // ❌ BUG #3 (Strict Mode Violation): Matches multiple product titles on the grid
    this.productTitles = page.locator('[data-test="product-name"]');
    this.hammerCheckbox = page.getByLabel("Hammer");
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async searchProduct(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async openFirstProduct(): Promise<void> {
    await this.productTitles.click();
  }

  async getFirstProductPrice(): Promise<string> {
    const price = await this.page
      .locator('[data-test="product-price"]')
      .first()
      .textContent();
    // ❌ BUG #4 (TS Compile Error): `price` is `string | null`, cannot assign directly to `string`
    return price;
  }
}
