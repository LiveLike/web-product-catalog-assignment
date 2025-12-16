export const applyCategoryFilter = (products, category) => {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
};

export const applyPriceFilter = (products, min, max) => {
  return products.filter((p) => p.price >= min && p.price <= max);
};

export const applyDiscounts = (products) => {
  return products.map((p) => {
    let discount = 0;
    if (p.category === "jewelery") discount = 10;
    if (p.category === "men's clothing") discount = 30;
    return {
      ...p,
      discountedPrice: +(p.price * (1 - discount / 100)).toFixed(2),
      discount,
    };
  });
};

export const sortProducts = (products, sortType) => {
  switch (sortType) {
    case "priceLowToHigh":
      return [...products].sort((a, b) => a.price - b.price);
    case "priceHighToLow":
      return [...products].sort((a, b) => b.price - a.price);
    case "discountHighToLow":
      return [...products].sort((a, b) => (b.discount || 0) - (a.discount || 0));
    default:
      return products;
  }
};
