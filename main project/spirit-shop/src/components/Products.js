import React from 'react';
import ProductCard from './ProductCard';

const Products = ({ products, selectedCategory }) => {
  if (products.length === 0) {
    return (
      <div className="container">
        <div className="no-products">
          <div className="no-products-icon">🍷</div>
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="products">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </section>
    </div>
  );
};

export default Products;