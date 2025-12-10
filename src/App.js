import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [priceRange, setPriceRange] = useState(null);
  const [sortType, setSortType] = useState(null);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const handlePriceChange = (min, max) => {
    setPriceRange({ min, max });
  };

  const handleSortChange = (sort) => {
    setSortType(sort);
  };

  return (
    <div className="App">
      <Navbar 
        onCategorySelect={handleCategorySelect} 
        selectedCategory={selectedCategory}
      />
      <div className="main-content">
        <ProductList 
          selectedCategory={selectedCategory} 
          priceRange={priceRange}
          onPriceChange={handlePriceChange}
          sortType={sortType}
          onSortChange={handleSortChange}
        />
      </div>
    </div>
  );
}

export default App;
