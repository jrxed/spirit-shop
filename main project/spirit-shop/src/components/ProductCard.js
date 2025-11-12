import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from './CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const {
    id,
    category,
    image,
    name,
    description,
    rating,
    abv,
    seller,
    sellerId,
    price,
    outOfStock = false
  } = product;

  return (
    <Link to={`/product/${id}`} className="product-card-link">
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
          <Link 
            to={`/profile/${sellerId}`}
            className="product-seller"
            onClick={(e) => e.stopPropagation()}
          >
            {seller}
          </Link>
          <div className="product-price">${price}</div>
          <button 
            className={`add-to-cart ${outOfStock ? 'out-of-stock' : ''}`} 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              !outOfStock && addToCart(id, 1);
            }}
            disabled={outOfStock}
          >
            {outOfStock ? '🛒 Out of Stock' : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;