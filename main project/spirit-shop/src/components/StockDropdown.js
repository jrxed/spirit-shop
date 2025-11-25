import React, { useState } from 'react';

const StockDropdown = ({ selectedStock, onStockChange, stockOptions }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option) => {
    onStockChange(option);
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
        <span className="select-value">{selectedStock}</span>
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
          {stockOptions.map((option) => (
            <button
              key={option}
              className={`dropdown-item ${selectedStock === option ? 'active' : ''}`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default StockDropdown;