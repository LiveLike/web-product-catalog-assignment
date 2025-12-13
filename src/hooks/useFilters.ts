import { useState, useEffect } from "react";
import type { Product } from "../types/product.types";
import { FilterService } from "../services/filterService";
import type { FilterState } from "../types/filter.types";

export const useFilters = (products: Product[]) => {
  const priceRange = FilterService.getPriceRange(products);

  const [filters, setFilters] = useState<FilterState>({
    category: "all categories",
    priceRange: priceRange,
  });

  useEffect(() => {
    if (products.length > 0) {
      const newPriceRange = FilterService.getPriceRange(products);
      setFilters((prev) => ({
        ...prev,
        priceRange: newPriceRange,
      }));
    }
  }, [products]);

  const updateCategory = (category: string) => {
    setFilters((prev) => ({ ...prev, category }));
  };

  const updatePriceRange = (priceRange: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange }));
  };

  const resetFilters = () => {
    setFilters({
      category: "all categories",
      priceRange: FilterService.getPriceRange(products),
    });
  };

  return { filters, updateCategory, updatePriceRange, resetFilters };
};
