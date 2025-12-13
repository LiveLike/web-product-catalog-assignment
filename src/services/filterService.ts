import type { Product } from "../types/product.types";
import type { FilterState } from "../types/filter.types";

export class FilterService {
  static filterByCategory(products: Product[], category: string): Product[] {
    if (category === "all categories") {
      return products;
    }
    return products.filter((product) => product.category === category);
  }

  static filterByPriceRange(
    products: Product[],
    priceRange: [number, number]
  ): Product[] {
    const [minPrice, maxPrice] = priceRange;
    return products.filter(
      (product) => product.price >= minPrice && product.price <= maxPrice
    );
  }

  static applyAllFilters(products: Product[], filters: FilterState): Product[] {
    let filtered = this.filterByCategory(products, filters.category);
    filtered = this.filterByPriceRange(filtered, filters.priceRange);
    return filtered;
  }

  static getPriceRange(products: Product[]): [number, number] {
    if (products.length === 0) return [0, 1000];
    const prices = products.map((p) => p.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }
}
