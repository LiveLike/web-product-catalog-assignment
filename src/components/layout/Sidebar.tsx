import CategoryFilter from "../filters/CategoryFilter";
import PriceRangeFilter from "../filters/PriceRangeFilter";

type SidebarProps = {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  loading: boolean;
  priceRange: [number, number];
  minPrice: number;
  maxPrice: number;
  onPriceRangeChange: (range: [number, number]) => void;
};

const Sidebar = ({
  categories,
  selectedCategory,
  onSelectCategory,
  loading,
  priceRange,
  minPrice,
  maxPrice,
  onPriceRangeChange,
}: SidebarProps) => {
  return (
    <div className="w-80 bg-gray-400 p-8 min-h-screen">
      <h2 className="text-xl font-bold mb-6">Categories</h2>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        loading={loading}
      />
      <PriceRangeFilter
        priceRange={priceRange}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onPriceRangeChange={onPriceRangeChange}
      />
    </div>
  );
};

export default Sidebar;
