import React, { useState, useEffect } from "react";
import CategoryList from "./CategoryList";
import ProductGrid from "./ProductGrid";
import FilterSort from "./FilterSort";
import {
  applyCategoryFilter,
  applyPriceFilter,
  applyDiscounts,
  sortProducts,
} from "../api/productService";

const categories = [
  { label: "All categories", value: "all" },
  { label: "Men’s Clothing", value: "men's clothing" },
  { label: "Women’s Clothing", value: "women's clothing" },
  { label: "Jewellery", value: "jewelery" },
  { label: "Electronics", value: "electronics" },
];

export default function Layout() {
  // --- HOOK LOGIC INSIDE LAYOUT ---
  const [products, setProducts] = useState([]);
  const [activeCat, setActiveCat] = useState("all");
  const [sortType, setSortType] = useState("");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(console.error);
  }, []);

  let filtered = applyCategoryFilter(products, activeCat);
  if (activeCat === "all") filtered = applyDiscounts(filtered);
  filtered = applyPriceFilter(filtered, priceRange.min, priceRange.max);
  filtered = sortProducts(filtered, sortType);

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* LEFT SIDEBAR */}
      <div className="w-64 bg-gray-300 p-6">
        <h2 className="font-semibold mb-6">Categories</h2>
        <CategoryList
          categories={categories}
          activeCat={activeCat}
          setActiveCat={setActiveCat}
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 p-8">
        <FilterSort setSortType={setSortType} setPriceRange={setPriceRange} />
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}
