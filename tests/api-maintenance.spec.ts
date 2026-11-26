import { test, expect } from "@playwright/test";
import { ProductListResponse } from "../types/toolshop.types";

test.describe("Toolshop API Maintenance Lab", () => {
  const API_BASE = "https://practicesoftwaretesting.com";

  test("Case 5: Fetch product catalog and validate schema", async ({
    request,
  }) => {
    // ❌ BUG #7 (Broken Endpoint): Endpoint is `/products`, not `/api/v1/products`
    const response = await request.get(`${API_BASE}/api/v1/products`);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as ProductListResponse;
    expect(body.data.length).toBeGreaterThan(0);

    // Fails at runtime because `inStock` is undefined on the actual API object
    expect(typeof body.data[0].inStock).toBe("boolean");
  });
});
