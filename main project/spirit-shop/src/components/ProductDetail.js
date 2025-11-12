import React, { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../data';
import { CartContext } from './CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const product = productsData.find((p) => p.id === parseInt(id));
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleAddToCart = () => {
    if (!product.outOfStock && quantity > 0) {
      addToCart(product.id, quantity);
    }
  };

  const updateQty = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Products</Link>
      <div className="product-main">
        <div className="image-wrapper">
          <img src={product.image} alt={product.name} className="product-detail-image" />
        </div>
        <div className="details">
          <span className="category-label">{product.category}</span>
          <h2 className="product-name">{product.name}</h2>
          <p className="product-desc">{product.description}</p>
          <div className="product-rating">{product.rating}</div>
          <div className="product-price">${product.price}</div>
          <div className="product-specs">
            <span>Alcohol Content: {product.abv.split(' · ')[0]}</span>
            <span>Volume: {product.abv.split(' · ')[1]}</span>
            <span>Seller: <Link to={`/profile/${product.sellerId}`}>{product.seller}</Link></span>
            <span className={product.outOfStock ? 'stock-out' : 'stock-in'}>
              Stock: {product.outOfStock ? 'Out of Stock' : 'In Stock'}
            </span>
          </div>
          <div className="quantity-selector">
            Quantity:
            <button onClick={() => updateQty(-1)} disabled={quantity <= 1}>-</button>
            <input type="number" value={quantity} readOnly />
            <button onClick={() => updateQty(1)}>+</button>
          </div>
          <button
            className={`add-to-cart ${product.outOfStock ? 'out-of-stock' : ''}`}
            onClick={handleAddToCart}
            disabled={product.outOfStock}
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="reviews">
        <h3>Customer Reviews</h3>
        {product.reviews.map((review, index) => (
          <div key={index} className="review">
            <div className="review-header">
              <span className="review-user">🍷 {review.user}</span>
              <span className="review-rating">{'★'.repeat(review.rating)}</span>
              <span className="review-date">{review.date}</span>
            </div>
            <p className="review-comment">{review.comment}</p>
          </div>
        ))}
        {product.reviews.length === 0 && <p>No reviews yet.</p>}
      </div>
    </div>
  );
};

export default ProductDetail;