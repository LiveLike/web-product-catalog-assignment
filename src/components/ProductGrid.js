import React from "react";

export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {products.map((item, index) => (
        <div key={index} className="bg-gray-300 p-4 flex flex-col items-start">
          <h3 className="font-semibold mb-2 line-clamp-1">{item.title}</h3>

          <div className="flex items-center gap-4 mb-4 w-full">
            <img
              src={item.image}
              alt="product"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div>
              <span className="font-semibold">
                ${item.discountedPrice || item.price}
              </span>
              <label className="block text-sm mb-1">Quantity</label>
              <input
                type="number"
                className="px-2 py-1 border border-gray-400 w-20"
              />
            </div>
          </div>

          <p className="text-sm text-gray-700 line-clamp-4">
            <span className="font-semibold">Description:</span>{" "}
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
