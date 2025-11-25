import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { productsData, userData } from '../data';

const AddProduct = () => {
  const navigate = useNavigate();
  const categories = [...new Set(productsData.map(p => p.category))];
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: categories[0] || 'Whiskey',
    alcohol: '',
    volume: '',
    stockStatus: 'In Stock',
    image: '',
  });

  const [previewURL, setPreviewURL] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewURL(URL.createObjectURL(file));
      setFormData({ ...formData, image: `/img/${file.name}` });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newId = Math.max(...productsData.map(p => p.id)) + 1;
    const outOfStock = formData.stockStatus === 'Out of Stock';
    const newProduct = {
      id: newId,
      category: formData.category,
      image: formData.image || '/img/default.jpg',
      name: formData.name,
      description: formData.description,
      rating: '⭐ 0 (0)',
      abv: `${formData.alcohol}% ABV · ${formData.volume}`,
      seller: `🍷 ${userData.name}`,
      sellerId: userData.id,
      price: parseFloat(formData.price) || 0,
      ratingValue: 0,
      outOfStock,
      stock: outOfStock ? 0 : 10, // Default stock if in stock
      reviews: [],
    };
    productsData.push(newProduct);
    navigate('/');
  };

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back</Link>
      <div className="add-product">
        <h2>Add New Product</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Image *</label>
            <div className="upload-container">
              <input type="file" onChange={handleFileChange} accept="image/*" />
              {previewURL ? (
                <img src={previewURL} alt="Preview" className="image-preview" />
              ) : (
                <>
                  <span className="upload-icon">↑</span>
                  <p>Upload product image</p>
                </>
              )}
            </div>
          </div>
          <div className="form-group">
            <label>Product Name *</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g. Chateau Margaux 2015"
            />
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              placeholder="Describe your product, its origin, tasting notes, etc."
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Price (USD) *</label>
              <input 
                type="number" 
                name="price" 
                value={formData.price} 
                onChange={handleChange} 
                placeholder="0.00"
                step="0.01"
              />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select 
                name="category" 
                value={formData.category} 
                onChange={handleChange}
                className="sort-select"
              >
                <option disabled>Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Alcohol Content (%)*</label>
              <input 
                type="text" 
                name="alcohol" 
                value={formData.alcohol} 
                onChange={handleChange} 
                placeholder="e.g. 13.5"
              />
            </div>
            <div className="form-group">
              <label>Volume *</label>
              <input 
                type="text" 
                name="volume" 
                value={formData.volume} 
                onChange={handleChange} 
                placeholder="e.g. 750ml, 1L, 500ml"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Stock Status</label>
            <select 
              name="stockStatus" 
              value={formData.stockStatus} 
              onChange={handleChange}
              className="sort-select"
            >
              <option>In Stock</option>
              <option>Out of Stock</option>
            </select>
          </div>
          <div className="form-buttons">
            <button type="button" onClick={() => navigate('/')} className="cancel-button">Cancel</button>
            <button type="submit" className="add-button">Add Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
