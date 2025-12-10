import './ProductCard.css';

const ProductCard = ({ product, selectedCategory }) => {
  // Calculate discount based on category
  const getDiscount = () => {
    // Only apply discount when All Categories is selected
    if (selectedCategory !== null) return 0;
    
    const category = product.category.toLowerCase();
    if (category === 'jewelery') return 10;
    if (category === "men's clothing") return 30;
    return 0;
  };

  const discount = getDiscount();
  const discountedPrice = discount > 0 ? product.price * (1 - discount / 100) : product.price;

  return (
    <div className="product-card">
      {discount > 0 && (
        <div className="discount-badge">{discount}% OFF</div>
      )}
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="price-container">
            {discount > 0 ? (
              <>
                <span className="product-price-original">${product.price.toFixed(2)}</span>
                <span className="product-price">${discountedPrice.toFixed(2)}</span>
              </>
            ) : (
              <span className="product-price">${product.price.toFixed(2)}</span>
            )}
          </div>
          <div className="product-rating">
            <span>⭐ {product.rating.rate}</span>
            <span className="rating-count">({product.rating.count})</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
