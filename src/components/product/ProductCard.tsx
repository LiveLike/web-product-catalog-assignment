import type { Product } from "../../types/product.types";
import { DiscountService } from "../../services/discountService";
import { useState } from "react";

type ProductCardProps = {
  product: Product;
  showDiscount: boolean;
};

const ProductCard = ({ product, showDiscount }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.currentTarget.value);

    setQuantity(value);

    if (value < 1) {
      setError("Quantity must be at least 1");
    } else {
      setError(null);
    }
  };

  const handleQuantityBlur = () => {
    if (quantity < 1) {
      setQuantity(1);
      setError(null);
    }
  };

  const discountRate = DiscountService.getDiscountRate(product.category);
  const discountedPrice = DiscountService.calculateDiscountedPrice(
    product.price,
    product.category
  );

  const hasDiscount = showDiscount && discountRate > 0;

  return (
    <div className="bg-gray-300 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-center font-semibold mb-4 text-lg h-14 overflow-hidden">
        {product.title}
      </h3>

      <div className="flex items-start gap-4 mb-4">
        <div className="w-20 h-20 rounded-full shrink-0 bg-white flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-16 h-16 object-contain"
          />
        </div>

        <div className="flex-1">
          {hasDiscount ? (
            <>
              <p className="text-sm text-gray-600 line-through">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-2xl font-bold text-green-600">
                ${discountedPrice.toFixed(2)}
              </p>
              <span className="inline-block mt-1 px-2 py-1 bg-green-500 text-white text-xs rounded">
                {discountRate}% OFF
              </span>
            </>
          ) : (
            <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
          )}

          <p className="text-sm text-gray-600 capitalize mt-1">
            {product.category}
          </p>

          <div className="mt-3">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Quantity
            </label>

            <input
              type="number"
              min={1}
              onChange={handleQuantityChange}
              onBlur={handleQuantityBlur}
              className={`w-20 px-2 py-1 border bg-white rounded text-sm focus:outline-none focus:ring-2 ${
                error
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 focus:ring-pink-400"
              }`}
            />

            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
          </div>
        </div>
      </div>

      <div>
        <p className="font-semibold mb-1">Description:</p>
        <p className="text-sm line-clamp-3">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
