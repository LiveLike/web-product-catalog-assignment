import React, { useState } from 'react';
import './SortButton.css';

const SortButton = ({ onSortChange, selectedCategory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState(null);

  const handleSortSelect = (sortType) => {
    setSelectedSort(sortType);
    onSortChange(sortType);
    setIsOpen(false);
  };

  const getSortLabel = () => {
    if (selectedSort === 'highToLow') return 'Price: High to Low';
    if (selectedSort === 'lowToHigh') return 'Price: Low to High';
    return 'Sort by Price';
  };

  return (
    <div className="sort-button-container">
      <button 
        className="sort-toggle" 
        onClick={() => setIsOpen(!isOpen)}
      >
        {getSortLabel()} {isOpen ? '▲' : '▼'}
      </button>
      
      {isOpen && (
        <div className="sort-dropdown">
          <button 
            className={`sort-option ${selectedSort === 'lowToHigh' ? 'active' : ''}`}
            onClick={() => handleSortSelect('lowToHigh')}
          >
            Price: Low to High
          </button>
          <button 
            className={`sort-option ${selectedSort === 'highToLow' ? 'active' : ''}`}
            onClick={() => handleSortSelect('highToLow')}
          >
            Price: High to Low
          </button>
          {selectedSort && (
            <button 
              className="sort-option clear"
              onClick={() => handleSortSelect(null)}
            >
              Clear Sort
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SortButton;
