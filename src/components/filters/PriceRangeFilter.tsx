import Slider from "../common/Slider";

type PriceRangeFilterProps = {
  priceRange: [number, number];
  minPrice: number;
  maxPrice: number;
  onPriceRangeChange: (range: [number, number]) => void;
};

const PriceRangeFilter = ({
  priceRange,
  minPrice,
  maxPrice,
  onPriceRangeChange,
}: PriceRangeFilterProps) => {
  return (
    <div className="mt-8 p-4 bg-gray-200 rounded-lg">
      <h3 className="font-semibold mb-4 text-lg">Price Range</h3>
      <Slider
        min={minPrice}
        max={maxPrice}
        value={priceRange}
        onChange={onPriceRangeChange}
      />
    </div>
  );
};

export default PriceRangeFilter;
