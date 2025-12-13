import { useProducts } from "../../hooks/useProduct";
import { useCategories } from "../../hooks/useCategory";
import { useFilters } from "../../hooks/useFilters";
import { FilterService } from "../../services/filterService";
import Sidebar from "../layout/Sidebar";
import ProductGrid from "./ProductGrid";
import { useSort } from "../../hooks/useSort";
import { SortingService } from "../../services/sortingService";
import SortingControls from "../filters/SortingControls";
import { useState, useEffect } from "react";
import type { Product } from "../../types/product.types";

const ProductPage = () => {
  const {
    products,
    loading: productsLoading,
    error: productsError,
  } = useProducts();
  const {
    categories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useCategories();
  const { filters, updateCategory, updatePriceRange } = useFilters(products);

  const { sortBy, updateSort } = useSort();

  const [displayProducts, setDisplayProducts] = useState<Product[]>([]);

  const [activeTab, setActiveTab] = useState<"sorting" | "filtering" | null>(
    null
  );

  useEffect(() => {
    const filtered = FilterService.applyAllFilters(products, filters);
    const sorted = SortingService.applySort(filtered, sortBy);
    setDisplayProducts(sorted);
  }, [products, filters, sortBy]);

  const [minPrice, maxPrice] = FilterService.getPriceRange(products);
  const showDiscountSort = filters.category === "all categories";
  const showDiscount = filters.category === "all categories";

  if (productsError || categoriesError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">Error loading data</p>
          <p className="text-gray-600">{productsError || categoriesError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar
        categories={categories}
        selectedCategory={filters.category}
        onSelectCategory={updateCategory}
        loading={categoriesLoading}
        priceRange={filters.priceRange}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onPriceRangeChange={updatePriceRange}
      />

      <div className="flex-1 p-8">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold capitalize">
                {filters.category}
              </h1>
              <p className="text-gray-600 mt-2">
                Showing {displayProducts.length} products
              </p>
            </div>
          </div>

          <div className="flex gap-4 mb-6">
            <button
              onClick={() =>
                setActiveTab(activeTab === "sorting" ? null : "sorting")
              }
              className={`px-8 py-3 font-medium transition-colors ${
                activeTab === "sorting"
                  ? "bg-pink-300 text-white"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              Sorting
            </button>
            <button
              onClick={() =>
                setActiveTab(activeTab === "filtering" ? null : "filtering")
              }
              className={`px-8 py-3 font-medium transition-colors ${
                activeTab === "filtering"
                  ? "bg-pink-300 text-white"
                  : "bg-red-950 text-white hover:bg-gray-700"
              }`}
            >
              Filtering
            </button>
          </div>

          {activeTab === "sorting" && (
            <div className="mb-6">
              <SortingControls
                sortBy={sortBy}
                onSortChange={updateSort}
                showDiscountSort={showDiscountSort}
              />
            </div>
          )}

          {activeTab === "filtering" && (
            <div className="bg-white p-4 rounded border border-gray-300 mb-6">
              <h3 className="font-semibold mb-3">Filter Options</h3>
              <p className="text-gray-600">
                Use the sidebar to filter by category and price range.
              </p>
            </div>
          )}
        </div>

        <ProductGrid
          products={displayProducts}
          loading={productsLoading}
          showDiscount={showDiscount}
        />
      </div>
    </div>
  );
};

export default ProductPage;
