import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { sellers, productsData, userData } from '../data';
import ProductCard from './ProductCard';

const Profile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('products');
  
  const profileId = parseInt(id);
  const isOwnProfile = profileId === userData.id;
  const profile = isOwnProfile ? userData : sellers.find((s) => s.id === profileId);

  if (!profile) {
    return <div>Seller not found</div>;
  }

  const profileProducts = productsData.filter((p) => p.sellerId === profile.id);

  return (
    <div className="container">
      <div className="seller-header">
        <div className="seller-avatar">{profile.avatar}</div>
        <div className="seller-info">
          <h1>{profile.name} <span className="verified-badge">Verified Seller</span></h1>
          <p className="seller-email">✉️ {profile.email}</p>
          <p className="seller-location">📍 {profile.location}</p>
          <p className="seller-member">🗓 Member since {profile.memberSince}</p>
        </div>
        <div className="seller-stats">
          <p>⭐ {profile.rating} seller rating</p>
          <p>{profile.productsSold} products sold</p>
          {isOwnProfile && (
            <p>{profile.productsBought} products bought</p>
          )}
        </div>
      </div>
      <div className="seller-tabs">
        <button 
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`} 
          onClick={() => setActiveTab('products')}
        >
          Products ({profileProducts.length})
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
          {profileProducts.map((product) => (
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
          {profile.orders.map((order) => (
            <div key={order.id} className="order-item">
              <div className="order-id">{order.id}</div>
              <div className="order-date">{order.date} · {order.items} items</div>
              <div className="order-price">${order.price}</div>
              <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;