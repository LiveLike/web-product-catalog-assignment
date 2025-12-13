import type { SortOption } from "../../types/sort.types";

type SortingControlsProps = {
  sortBy: SortOption;
  onSortChange: (sortBy: SortOption) => void;
  showDiscountSort: boolean;
};

const SortingControls = ({
  sortBy,
  onSortChange,
  showDiscountSort,
}: SortingControlsProps) => {
  const handleChange: React.ChangeEventHandler<HTMLSelectElement> = (e) => {
    onSortChange(e.currentTarget.value as SortOption);
  };

  return (
    <div className="flex items-center gap-4">
      <label className="font-medium text-gray-700">Sort By:</label>

      <select
        value={sortBy}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-pink-400"
      >
        <option value="none">No Sorting</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>

        {showDiscountSort && (
          <>
            <option value="discount-asc">Discount: Low to High</option>
            <option value="discount-desc">Discount: High to Low</option>
          </>
        )}
      </select>
    </div>
  );
};

export default SortingControls;
