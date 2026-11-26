import { test, expect } from "@playwright/test";
import { ProductListResponse } from "../types/toolshop.types";

test.describe("Toolshop API Maintenance Lab", () => {
  const API_BASE = "https://api.practicesoftwaretesting.com";

  test("Case 5: Fetch product catalog and validate schema", async ({
    request,
  }) => {
    const response = await request.get(`${API_BASE}/products`, {
      timeout: 10_000,
    });
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/application\/json/i);

    const body = (await response.json()) as ProductListResponse;
  });
});
