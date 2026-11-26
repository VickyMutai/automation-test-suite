export interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

export interface ProductListResponse {
  current_page: number;
  data: Product[];
}
