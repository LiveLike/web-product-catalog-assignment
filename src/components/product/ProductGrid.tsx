import type { Product } from "../../types/product.types";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  loading: boolean;
  showDiscount: boolean;
};

const ProductGrid = ({ products, loading, showDiscount }: ProductGridProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-gray-300 p-6 rounded-lg h-64 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No products found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showDiscount={showDiscount}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
