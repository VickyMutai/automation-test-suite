import { test, expect } from "@playwright/test";
import { ToolshopPage } from "../pages/ToolshopPage";

test.describe("Toolshop UI Maintenance Lab", () => {
  test("Case 1 & 2: Search for Hammer and open details page", async ({
    page,
  }) => {
    const toolshop = new ToolshopPage(page);
    await toolshop.goto();

    await toolshop.searchProduct("Hammer");
    await toolshop.openFirstProduct();

    await expect(page).toHaveURL(/.*\/product\/.*/);
  });

  test("Case 3: Filter products by Hammer category", async ({ page }) => {
    const toolshop = new ToolshopPage(page);
    await toolshop.goto();

    // ❌ BUG #5 (Race Condition): Missing `await` before check() + non-retrying count() assertion
    toolshop.hammerCheckbox.check();

    const cardCount = await page.locator(".card").count();
    expect(cardCount).toBeLessThan(9);
  });

  test("Case 4: Contact form required field validation", async ({ page }) => {
    await page.goto("/contact");
    await page.locator('[data-test="contact-submit"]').click();

    const firstNameError = page.locator('[data-test="first-name-error"]');
    // ❌ BUG #6 (Assertion Mismatch): UI displays "First name is required"
    await expect(firstNameError).toHaveText("Please enter your first name");
  });
});
