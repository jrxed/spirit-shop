import React from 'react';

const ProductCard = ({ product }) => {
  const {
    category,
    image,
    name,
    description,
    rating,
    abv,
    seller,
    price,
    outOfStock = false
  } = product;

  return (
    <div className="product-card">
      <div className="image-container">
        <span className="category-label">{category}</span>
        <img src={image} alt={name} className="product-image" />
        {outOfStock && <div className="out-of-stock-label">Out of Stock</div>}
      </div>
      <div className="product-info">
        <div className="product-name">{name}</div>
        <div className="product-desc">{description}</div>
        <div className="product-rating">{rating} · {abv}</div>
        <div className="product-seller">{seller}</div>
        <div className="product-price">${price}</div>
        <button className={`add-to-cart ${outOfStock ? 'out-of-stock' : ''}`}>
          {outOfStock ? '🛒 Out of Stock' : '🛒 Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;