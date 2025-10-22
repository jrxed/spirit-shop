import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import CategoriesNav from './components/CategoriesNav';
import Products from './components/Products';

const productsData = [
  {
    category: "Wine",
    image: "img/wine.jpg",
    name: "Château Margaux 2015",
    description: "A legendary floorbeau wine with exceptional depth and complexity. Flakes of dark berries, oak, and...",
    rating: "⭐ 4.8 (127)",
    abv: "13.5% ABV · 750ml",
    seller: "🍷 Premium Wines Co.",
    price: 299.99,
    ratingValue: 4.8
  },
  {
    category: "Vodka",
    image: "img/vodka.jpg",
    name: "Grey Goose Vodka",
    description: "Ultra-premium French vodka distilled from finest French winter wheat. Smooth and refined taste.",
    rating: "⭐ 4.6 (198)",
    abv: "40% ABV · 750ml",
    seller: "🍷 Spirit Masters",
    price: 49.99,
    ratingValue: 4.6
  },
  {
    category: "Champagne",
    image: "img/champagne.jpg",
    name: "Dom Pérignon Vintage 2012",
    description: "Prestigious champagne with fine bubbles and elegant taste. Perfect for celebration...",
    rating: "⭐ 4.7 (156)",
    abv: "12.5% ABV · 750ml",
    seller: "🍷 Premium Wines Co.",
    price: 189.99,
    ratingValue: 4.7,
    outOfStock: true
  },
  {
    category: "Beer",
    image: "img/beer.jpg",
    name: "Craft IPA Collection",
    description: "A selection of artisanal India Pale Ales featuring hoppy and citrusy flavors from local breweries.",
    rating: "⭐ 4.4 (214)",
    abv: "6.5% ABV · 6 x 330ml",
    seller: "🍷 Hop Culture Brewery",
    price: 24.99,
    ratingValue: 4.4
  },
  {
    category: "Whiskey",
    image: "img/whiskey.jpg",
    name: "Macallan 18 Year Single Malt",
    description: "Rich and complex Scotch whisky aged for 18 years. Features notes of dried fruits...",
    rating: "⭐ 4.9 (89)",
    abv: "43% ABV · 750ml",
    seller: "🍷 Spirit Masters",
    price: 459.99,
    ratingValue: 4.9
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Highest Rated');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = productsData;
    
    if (selectedCategory !== 'All') {
      filtered = productsData.filter(product => product.category === selectedCategory);
    }
    
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'Highest Rated':
          return b.ratingValue - a.ratingValue;
        case 'Price: Low to High':
          return a.price - b.price;
        case 'Price: High to Low':
          return b.price - a.price;
        case 'Name A-Z':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
    
    return sorted;
  }, [selectedCategory, sortBy]);

  return (
    <div className="App">
      <Header />
      <Intro />
      <CategoriesNav 
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <Products 
        products={filteredAndSortedProducts}
        selectedCategory={selectedCategory}
      />
    </div>
  );
}

export default App;