import { useState, useEffect, useCallback } from 'react';
import ProductCard from './ProductCard';
import PriceFilter from './PriceFilter';
import SortButton from './SortButton';
import './ProductList.css';

const ProductList = ({ selectedCategory, priceRange, onPriceChange, sortType, onSortChange }) => {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(1000);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const url = selectedCategory 
        ? `https://fakestoreapi.com/products/category/${selectedCategory}`
        : 'https://fakestoreapi.com/products';
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setAllProducts(data);
      
      // Calculate min and max prices
      if (data.length > 0) {
        const prices = data.map(p => p.price);
        const min = Math.floor(Math.min(...prices));
        const max = Math.ceil(Math.max(...prices));
        setPriceMin(min);
        setPriceMax(max);
      }
      
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Initialize price range when products are loaded
  useEffect(() => {
    if (allProducts.length > 0 && !priceRange) {
      const prices = allProducts.map(p => p.price);
      const min = Math.floor(Math.min(...prices));
      const max = Math.ceil(Math.max(...prices));
      onPriceChange(min, max);
    }
  }, [allProducts, priceRange, onPriceChange]);

  useEffect(() => {
    // Filter products by price range
    if (allProducts.length > 0 && priceRange) {
      let filtered = allProducts.filter(
        product => product.price >= priceRange.min && product.price <= priceRange.max
      );
      
      // Apply sorting
      if (sortType === 'lowToHigh') {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
      } else if (sortType === 'highToLow') {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
      }
      
      setProducts(filtered);
    } else {
      let sorted = [...allProducts];
      
      // Apply sorting to all products
      if (sortType === 'lowToHigh') {
        sorted = sorted.sort((a, b) => a.price - b.price);
      } else if (sortType === 'highToLow') {
        sorted = sorted.sort((a, b) => b.price - a.price);
      }
      
      setProducts(sorted);
    }
  }, [allProducts, priceRange, sortType]);

  if (loading) {
    return (
      <div className="product-list-container">
        <div className="loading">
          <div className="spinner"></div>
          <span>Loading products...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-list-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h1>{selectedCategory ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1) : 'All Products'}</h1>
        <p className="product-count">{products.length} items available</p>
      </div>
      
      {priceRange && (
        <div className="filter-controls">
          <PriceFilter
            minPrice={priceMin}
            maxPrice={priceMax}
            onPriceChange={onPriceChange}
          />
          <SortButton 
            onSortChange={onSortChange} 
            selectedCategory={selectedCategory}
          />
        </div>
      )}
      
      {products.length === 0 ? (
        <div className="no-products-message">
          <p>No products fall in this price range.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              selectedCategory={selectedCategory}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
