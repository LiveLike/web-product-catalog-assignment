import React, { useState, useEffect } from 'react';
import './PriceFilter.css';

const PriceFilter = ({ minPrice, maxPrice, onPriceChange }) => {
  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setLocalMin(minPrice);
    setLocalMax(maxPrice);
  }, [minPrice, maxPrice]);

  const handleMinChange = (e) => {
    const value = parseFloat(e.target.value);
    setLocalMin(value);
    onPriceChange(value, localMax);
  };

  const handleMaxChange = (e) => {
    const value = parseFloat(e.target.value);
    setLocalMax(value);
    onPriceChange(localMin, value);
  };

  const minPercentage = ((localMin - minPrice) / (maxPrice - minPrice)) * 100;
  const maxPercentage = ((localMax - minPrice) / (maxPrice - minPrice)) * 100;

  return (
    <div className="price-filter">
      <button 
        className="price-filter-toggle" 
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '− ' : '+ '}Filter by Price
      </button>
      
      {isOpen && (
        <div className="price-filter-content">
          <h3>Price Range</h3>
          <div className="price-display">
            <span className="price-value">${localMin.toFixed(2)}</span>
            <span className="price-separator">-</span>
            <span className="price-value">${localMax.toFixed(2)}</span>
          </div>
          
          <div className="slider-container">
            <div className="slider-track">
              <div 
                className="slider-range" 
                style={{
                  left: `${minPercentage}%`,
                  right: `${100 - maxPercentage}%`
                }}
              ></div>
            </div>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step="0.01"
              value={localMin}
              onChange={handleMinChange}
              className="slider slider-min"
            />
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step="0.01"
              value={localMax}
              onChange={handleMaxChange}
              className="slider slider-max"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PriceFilter;
