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
    producer_id: sellerId,
    price,
    stock_quantity
  } = product;
  const outOfStock = stock_quantity === 0;
  const rating = `⭐ ${average_rating} (${reviews_count})`;
  const abv = `${strength}% ABV · ${volume_ml}ml`;
  const seller = '🍷 Producer';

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
            to={`/profile/${sellerId}`}
            className="product-seller"
            onClick={(e) => e.stopPropagation()}
          >
            {seller}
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