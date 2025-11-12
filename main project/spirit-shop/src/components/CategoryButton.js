import React from 'react';

const CategoryButton = ({ category, selected, onClick }) => {
  return (
    <button
      className={`category-button ${selected ? 'active' : ''}`}
      onClick={() => onClick(category)}
    >
      {category}
    </button>
  );
};

export default CategoryButton;