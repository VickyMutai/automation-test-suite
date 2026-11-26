import { Page, Locator } from "@playwright/test";

export class ToolshopPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productTitles: Locator;
  readonly hammerCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');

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

  async openProduct(name: string): Promise<void> {
    await this.productTitles
      .and(this.page.getByText(name, { exact: true }))
      .click();
  }
  async getFirstProductPrice(): Promise<string> {
    const price = await this.page
      .locator('[data-test="product-price"]')
      .first()
      .textContent();
    return price;
  }
}
