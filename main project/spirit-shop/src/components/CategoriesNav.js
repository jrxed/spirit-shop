import React, { useState } from 'react';

const CategoriesNav = ({ selectedCategory, onCategoryChange, sortBy, onSortChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = ['All', 'Wine', 'Spirits', 'Beer', 'Champagne', 'Whiskey', 'Vodka', 'Rum'];
  const sortOptions = ['Highest Rated', 'Price: Low to High', 'Price: High to Low', 'Name A-Z'];

  const handleOptionSelect = (option) => {
    onSortChange(option);
    setIsDropdownOpen(false);
  };

  return (
    <div className="container">
      <div className="categories-container">
        <div className="categories">
          {categories.map(category => (
            <button
              key={category}
              className={`category-button ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
          <div className="categories-right">
            <div className="dropdown-container">
              <button
                type="button"
                role="combobox"
                aria-expanded={isDropdownOpen}
                aria-autocomplete="none"
                className="select-trigger"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <span className="select-value">{sortBy}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`chevron-down ${isDropdownOpen ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div className="dropdown-menu">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      className={`dropdown-item ${sortBy === option ? 'active' : ''}`}
                      onClick={() => handleOptionSelect(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesNav;