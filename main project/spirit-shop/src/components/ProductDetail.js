import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, getReviewsByProductId } from '../api';
import { CartContext } from './CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, cart, refetchCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);


  useEffect(() => {
    async function fetchProduct() {
      try {
        const prod = await getProductById(parseInt(id));
        setProduct(prod);
        const revs = await getReviewsByProductId(parseInt(id));
        setReviews(revs);
      } catch (err) {
        setError('Failed to load product');
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!product) return <div>Product not found</div>;

  const handleAddToCart = () => {
    if (!product || product.stock_quantity === 0) return;

    const available = Math.min(quantity, product.stock_quantity);
    addToCart(product.id, available);
    product.stock_quantity -= available;
    quantity = 0;
  };

  const updateQty = (delta) => {
    setQuantity((prev) => Math.max(1, Math.min(prev + delta, product.stock_quantity)));
  };

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Products</Link>
      <div className="product-main">
        <div className="image-wrapper">
          <img src={product.image_url || '/img/default.jpg'} alt={product.title} className="product-detail-image" />
        </div>
        <div className="details">
          <h2 className="product-name">{product.title}</h2>
          <p className="product-desc">{product.description}</p>
          <div className="product-rating">⭐ {product.average_rating} ({product.reviews_count})</div>
          <div className="product-price">${product.price}</div>
          <div className="product-specs">
            <span>Alcohol Content: {product.strength}%</span>
            <span>Volume: {product.volume_ml}ml</span>
            <span>Seller: <Link to={`/profile/${product.producer_id}`}>🍷 Producer</Link></span> {/* Нужно имя producer */}
            <span className={product.stock_quantity === 0 ? 'stock-out' : 'stock-in'}>
              Stock: {product.stock_quantity === 0 ? 'Out of Stock' : 'In Stock'}
            </span>
          </div>
          <div className="quantity-selector">
            Quantity:
            <button onClick={() => updateQty(-1)} disabled={quantity <= 0}>-</button>
            <input type="number" value={quantity} readOnly />
            <button onClick={() => updateQty(1)} disabled={quantity >= product.stock_quantity}>+</button>
          </div>
          <button
            className={`add-to-cart ${product.stock_quantity === 0 ? 'out-of-stock' : ''}`}
            onClick={handleAddToCart}
            disabled={product.stock_quantity === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="reviews">
        <h3>Customer Reviews</h3>
        {reviews !== null && reviews.map((review, index) => (
          <div key={index} className="review">
            <div className="review-header">
              <span className="review-user">🍷 User {review.author_id}</span>
              <span className="review-rating">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
              <span className="review-date">{review.created_at}</span>
            </div>
            <p className="review-comment">{review.text}</p>
          </div>
        ))}
        {(reviews === null || reviews.length === 0) && <p>No reviews yet.</p>}
      </div>
    </div>
  );
};

export default ProductDetail;