import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserById, getAllProducts, getOrdersByUserId } from '../api';
import ProductCard from './ProductCard';
import { useAuth } from './AuthContext';

const Profile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('products');
  const [profile, setProfile] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const profileId = parseInt(id);
  const { user } = useAuth();
  const isOwnProfile = user && profileId === user.id;

  useEffect(() => {
    async function fetchData() {
      try {
        const userData = await getUserById(profileId);
        setProfile(userData);
        const allProducts = await getAllProducts();
        const profileProducts = allProducts.filter(p => p.producer_id === profileId);
        setProducts(profileProducts);
        if (isOwnProfile) {
          const userOrders = await getOrdersByUserId(profileId);
          setOrders(userOrders);
        }
      } catch (err) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [profileId, isOwnProfile]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!profile) return <div>Seller not found</div>;

  return (
    <div className="container">
      <div className="seller-header">
        <div className="seller-avatar">{profile.username.charAt(0).toUpperCase()}</div>
        <div className="seller-info">
          <h1>{profile.username} <span className="verified-badge">Verified Seller</span></h1>
          <p className="seller-email">✉️ {profile.email}</p>
          <p className="seller-location">📍 Location not set</p>
          <p className="seller-member">🗓 Member since {profile.created_at}</p>
        </div>
        <div className="seller-stats">
          <p>⭐ {profile.rating} seller rating ({profile.rating_count})</p>
          <p>{products.length} products sold</p>
          {isOwnProfile && (
            <p>Products bought not implemented</p>
          )}
        </div>
      </div>
      <div className="seller-tabs">
        <button 
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`} 
          onClick={() => setActiveTab('products')}
        >
          Products ({products.length})
        </button>
        <button 
          className={`tab-button ${activeTab === 'reviews' ? 'active' : ''}`} 
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
        {isOwnProfile && (
          <button 
            className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`} 
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
        )}
      </div>
      {activeTab === 'products' && (
        <div className="seller-products">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      {activeTab === 'reviews' && (
        <div className="seller-reviews">
          <p>No reviews available yet.</p>
        </div>
      )}
      {isOwnProfile && activeTab === 'orders' && (
        <div className="user-orders">
          {orders.map((order) => (
            <div key={order.id} className="order-item">
              <div className="order-id">{order.id}</div>
              <div className="order-date">{order.created_at} · Items not loaded</div>
              <div className="order-price">${order.total_amount}</div>
              <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
