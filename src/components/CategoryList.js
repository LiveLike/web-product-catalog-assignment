import React from "react";

export default function CategoryList({ categories, activeCat, setActiveCat }) {
  return (
    <ul className="space-y-4">
      {categories.map((cat) => (
        <li
          key={cat.value}
          onClick={() => setActiveCat(cat.value)}
          className={`cursor-pointer ${
            activeCat === cat.value ? "text-pink-500 font-semibold" : "text-gray-800"
          }`}
        >
          {cat.label}
        </li>
      ))}
    </ul>
  );
}
