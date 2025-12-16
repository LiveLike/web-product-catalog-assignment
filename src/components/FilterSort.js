import React, { useState } from "react";

export default function FilterSort({ setSortType, setPriceRange }) {
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(1000);

  const applyPrice = () => {
    setPriceRange({ min: Number(min), max: Number(max) });
  };

  return (
    <div className="flex gap-4 mb-8 items-center">
      <button
        onClick={() => setSortType("priceLowToHigh")}
        className="bg-pink-300 px-4 py-2 font-medium"
      >
        Price Low to High
      </button>
      <button
        onClick={() => setSortType("priceHighToLow")}
        className="bg-pink-300 px-4 py-2 font-medium"
      >
        Price High to Low
      </button>
      <button
        onClick={() => setSortType("discountHighToLow")}
        className="bg-pink-300 px-4 py-2 font-medium"
      >
        Discount
      </button>

      <div className="flex gap-2 items-center">
        <input
          type="number"
          placeholder="Min"
          className="w-16 px-2 py-1 border border-gray-400"
          value={min}
          onChange={(e) => setMin(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max"
          className="w-16 px-2 py-1 border border-gray-400"
          value={max}
          onChange={(e) => setMax(e.target.value)}
        />
        <button
          onClick={applyPrice}
          className="bg-gray-700 text-white px-4 py-2 font-medium"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
