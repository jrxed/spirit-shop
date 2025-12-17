import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const {
    id,
    category,
    image_url: image,
    title: name,
    description,
    average_rating,
    reviews_count,
    strength,
    volume_ml,
    producer_id,
    producer_username,
    price,
    stock_quantity
  } = product;
  const outOfStock = stock_quantity === 0;
  const rating = `⭐ ${parseFloat(average_rating).toFixed(2)} (${reviews_count})`;
  const abv = `${strength}% ABV · ${volume_ml}ml`;

  return (
    <Link to={`/product/${id}`} className="product-card-link">
      <div className="product-card">
        <div className="image-container">
          <span className="category-label">{category}</span>
          <img src={image || '/img/default.jpg'} alt={name} className="product-image" />
          {outOfStock && <div className="out-of-stock-label">Out of Stock</div>}
        </div>
        <div className="product-info">
          <div className="product-name">{name}</div>
          <div className="product-desc">{description}</div>
          <div className="product-rating">{rating} · {abv}</div>
          <Link 
            to={`/profile/${producer_id}`}
            className="product-seller"
            onClick={(e) => e.stopPropagation()}
          >
            {producer_username}
          </Link>
          <div className="product-price">${price}</div>
          <button 
            className={`add-to-cart ${outOfStock ? 'out-of-stock' : ''}`} 
            disabled={outOfStock}
          >
            {outOfStock ? 'Out of Stock' : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;