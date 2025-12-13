import type { Product } from "../types/product.types";
import type { SortOption } from "../types/sort.types";
import { DiscountService } from "./discountService";

export class SortingService {
  static sortByPriceAsc(products: Product[]): Product[] {
    const sorted = [...products];
    sorted.sort((a, b) => a.price - b.price);
    return sorted;
  }

  static sortByPriceDesc(products: Product[]): Product[] {
    const sorted = [...products];
    sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }

  static sortByDiscount(
    products: Product[],
    direction: "ascending" | "descending" = "descending"
  ): Product[] {
    return [...products].sort((a, b) => {
      const diff =
        DiscountService.getDiscountRate(a.category) -
        DiscountService.getDiscountRate(b.category);

      return direction === "ascending" ? diff : -diff;
    });
  }

  static applySort(products: Product[], sortBy: SortOption): Product[] {
    if (!products || products.length === 0) {
      return products;
    }

    if (sortBy === "none") {
      return [...products];
    }

    switch (sortBy) {
      case "price-asc":
        return this.sortByPriceAsc(products);
      case "price-desc":
        return this.sortByPriceDesc(products);
      case "discount-asc":
        return this.sortByDiscount(products, "ascending");
      case "discount-desc":
        return this.sortByDiscount(products, "descending");
      default:
        return [...products];
    }
  }
}
