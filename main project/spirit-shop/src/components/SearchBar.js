import React from 'react';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-container">
      <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.3-4.3"/>
      </svg>
      <input type="text" className="search-bar" placeholder="Search wines, spirits, beer..." value={value} onChange={onChange}/>
    </div>
  );
};

export default SearchBar;