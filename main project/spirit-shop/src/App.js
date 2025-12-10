import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import CartProvider from './components/CartContext';
import AuthProvider, { useAuth } from './components/AuthContext';
import Header from './components/Header';
import Intro from './components/Intro';
import CategoriesNav from './components/CategoriesNav';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Profile from './components/Profile';
import AddProduct from './components/AddProduct';
import Auth from './components/Auth';
import { getAllProducts } from './api';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStock, setSelectedStock] = useState('All');
  const [sortBy, setSortBy] = useState('Highest Rated');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredAndSortedProducts = React.useMemo(() => {
    let filtered = products;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (selectedStock !== 'All') {
      filtered = filtered.filter(product => (product.stock_quantity === 0) === (selectedStock === 'Out of Stock'));
    }

    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    try {
      const sorted = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case 'Highest Rated':
            return b.average_rating - a.average_rating;
          case 'Price: Low to High':
            return a.price - b.price;
          case 'Price: High to Low':
            return b.price - a.price;
          case 'Name A-Z':
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });
      
      return sorted;
    } catch (error) {
      return [];
    }
  }, [products, selectedCategory, selectedStock, sortBy, searchQuery]);

  if (loading) return <div>Loading app...</div>;
  if (error) return <div>{error}</div>;

  return (
    <AuthProvider>
      <CartProvider>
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
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
