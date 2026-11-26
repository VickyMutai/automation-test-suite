export interface Product {
  id: string;
  name: string;
  price: number;
  // ❌ BUG #1 (TypeScript / Contract Mismatch): The Toolshop API returns `is_location_offer`, not `inStock`
  inStock: boolean;
}

export interface ProductListResponse {
  current_page: number;
  data: Product[];
}
