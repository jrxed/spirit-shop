import React from 'react';
import CategoryDropdown from './CategoryDropdown';
import StockDropdown from './StockDropdown';
import SortDropdown from './SortDropdown';

const CategoriesNav = ({ selectedCategory, onCategoryChange, selectedStock, onStockChange, sortBy, onSortChange }) => {
  const categories = ['All', 'Wine', 'Spirits', 'Beer', 'Champagne', 'Whiskey', 'Vodka', 'Rum', 'Other'];
  const stockOptions = ['All', 'In Stock', 'Out of Stock'];
  const sortOptions = ['Highest Rated', 'Price: Low to High', 'Price: High to Low', 'Name A-Z'];

  return (
    <div className="container">
      <div className="categories-container">
        <div className="categories">
          <CategoryDropdown 
            selectedCategory={selectedCategory}
            onCategoryChange={onCategoryChange}
            categories={categories}
          />
          <StockDropdown 
            selectedStock={selectedStock}
            onStockChange={onStockChange}
            stockOptions={stockOptions}
          />
          <div className="categories-right">
            <SortDropdown 
              sortBy={sortBy}
              onSortChange={onSortChange}
              sortOptions={sortOptions}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesNav;