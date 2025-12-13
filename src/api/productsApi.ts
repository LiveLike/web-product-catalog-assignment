import type { Product } from "../types/product.types";

export class ProductsApi {
  private static readonly BASE_URL = "https://fakestoreapi.com";

  static async fetchProducts(): Promise<Product[]> {
    const response = await fetch(`${this.BASE_URL}/products`);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return response.json();
  }

  static async fetchCategories(): Promise<string[]> {
    const response = await fetch(`${this.BASE_URL}/products/categories`);
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    return response.json();
  }
}
