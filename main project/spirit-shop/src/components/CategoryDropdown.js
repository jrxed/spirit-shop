import React, { useState } from 'react';

const CategoryDropdown = ({ selectedCategory, onCategoryChange, categories }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (category) => {
    onCategoryChange(category);
    setIsOpen(false);
  };

  return (
    <div className="dropdown-container">
      <button
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-autocomplete="none"
        className="select-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="select-value">{selectedCategory}</span>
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
          className={`chevron-down ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>
      
      {isOpen && (
        <div className="dropdown-menu">
          {categories.map((category) => (
            <button
              key={category}
              className={`dropdown-item ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleSelect(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryDropdown;