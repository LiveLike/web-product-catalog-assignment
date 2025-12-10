import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ onCategorySelect, selectedCategory }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://fakestoreapi.com/products/categories');
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <h2>Store</h2>
      </div>
      <ul className="navbar-menu">
        <li className={`navbar-item ${selectedCategory === null ? 'active' : ''}`}>
          <a href="#all" onClick={(e) => { e.preventDefault(); onCategorySelect(null); }}>
            All Products
          </a>
        </li>
        {loading ? (
          <li className="navbar-item">
            <span className="navbar-loading">Loading...</span>
          </li>
        ) : (
          categories.map((category) => (
            <li 
              key={category} 
              className={`navbar-item ${selectedCategory === category ? 'active' : ''}`}
            >
              <a 
                href={`#${category}`} 
                onClick={(e) => { e.preventDefault(); onCategorySelect(category); }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </a>
            </li>
          ))
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
