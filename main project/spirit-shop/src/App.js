import React, { useState, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Intro from './components/Intro';
import CategoriesNav from './components/CategoriesNav';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Profile from './components/Profile';
import AddProduct from './components/AddProduct';
import Auth from './components/Auth';
import { productsData } from './data';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStock, setSelectedStock] = useState('All');
  const [sortBy, setSortBy] = useState('Highest Rated');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = productsData;
    
    if (selectedCategory !== 'All') {
      filtered = productsData.filter(product => product.category === selectedCategory);
    }

    if (selectedStock !== 'All') {
      filtered = filtered.filter(product => product.outOfStock === (selectedStock === 'Out of Stock'));
    }

    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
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
  }, [selectedCategory, selectedStock, sortBy, searchQuery]);

  return (
    <div className="App">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Routes>
        <Route path="/" element={
          <>
            <Intro />
            <CategoriesNav 
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedStock={selectedStock}
              onStockChange={setSelectedStock}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
            <Products 
              products={filteredAndSortedProducts}
              selectedCategory={selectedCategory}
            />
          </>
        } />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </div>
  );
}

export default App;