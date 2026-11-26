import { test, expect } from "@playwright/test";
import { ToolshopPage } from "../pages/ToolshopPage";

test.describe("Toolshop UI Maintenance Lab", () => {
  test("Case 1 & 2: Search for Hammer and open details page", async ({
    page,
  }) => {
    const toolshop = new ToolshopPage(page);
    await toolshop.goto();

    await toolshop.searchProduct("Hammer");
    await toolshop.openProduct("Hammer");

    await expect(page).toHaveURL(/.*\/product\/.*/);
  });

  test("Case 3: Filter products by Hammer category", async ({ page }) => {
    const toolshop = new ToolshopPage(page);
    await toolshop.goto();

    await toolshop.hammerCheckbox.click();
    await expect(toolshop.hammerCheckbox).toBeChecked();

    await expect(
      page.getByRole("heading", { name: "Hammer", exact: true, level: 5 }),
    ).toBeVisible();
  });

  test("Case 4: Contact form required field validation", async ({ page }) => {
    await page.goto("/contact");
    await page.locator('[data-test="contact-submit"]').click();

    const firstNameError = page.locator('[data-test="first-name-error"]');
    await expect(firstNameError).toHaveText("First name is required");
  });
});
