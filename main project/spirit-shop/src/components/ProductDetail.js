import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, getReviewsByProductId, createReview } from '../api';
import { CartContext } from './CartContext';
import { useAuth } from './AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [reviewError, setReviewError] = useState(null);
  const [hoverRating, setHoverRating] = useState(0);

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

  const handleAddToCart = () => {
    if (!product || product.stock_quantity === 0) return;

    const available = Math.min(quantity, product.stock_quantity);
    addToCart(product.id, available);
  }

  const updateQty = (delta) => {
    setQuantity((prev) => Math.max(1, Math.min(prev + delta, product.stock_quantity)));
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) return;
    setReviewError(null);
    try {
      const reviewData = {
        product_id: product.id,
        author_id: user.id,
        rating: rating,
        text: text || null,
      };
      await createReview(reviewData);
      const updatedProd = await getProductById(parseInt(id));
      setProduct(updatedProd);
      const updatedRevs = await getReviewsByProductId(parseInt(id));
      setReviews(updatedRevs);
      setRating(5);
      setText('');
    } catch (err) {
      setReviewError('Failed to submit review: ' + err.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!product) return <div>Product not found</div>;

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
          <div className="product-rating">⭐ {parseFloat(product.average_rating).toFixed(2)} ({product.reviews_count})</div>
          <div className="product-price">${product.price}</div>
          <div className="product-specs">
            <span>Alcohol Content: {product.strength}%</span>
            <span>Volume: {product.volume_ml}ml</span>
            <span>Seller: <Link to={`/profile/${product.producer_id}`}>{product.producer_username}</Link></span>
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
              <div className="review-author">
                <span className="review-user">{review.username}</span>
              </div>
              <div className="review-stars">
                <span className="review-rating">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
              </div>
              <div className="review-time">
                <span className="review-date">{review.created_at}</span>
              </div>
            </div>
            <p className="review-comment">{review.text}</p>
          </div>
        ))}
        {(reviews === null || reviews.length === 0) && <p>No reviews yet.</p>}
      </div>
      <div className="leave-review">
        <h3>Leave a Review</h3>
        {!user ? (
          <p>Please <Link to="/auth">login</Link> to leave a review.</p>
        ) : (
          <form onSubmit={handleSubmitReview}>
            <div className="form-group">
              <label>Rating:</label>
              <div className="rating-selector" onMouseLeave={() => setHoverRating(0)}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`star ${(hoverRating || rating) >= star ? 'filled' : ''}`}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Comment:</label>
              <textarea 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder="Write your review here..."
              />
            </div>
            {reviewError && <p className="error">{reviewError}</p>}
            <button type="submit" className="submit-review">Submit Review</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;