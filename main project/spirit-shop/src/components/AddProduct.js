import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createProduct, uploadImage } from '../api';

const AddProduct = () => {
  const categories = ['All', 'Wine', 'Spirits', 'Beer', 'Champagne', 'Whiskey', 'Vodka', 'Rum', 'Other'];

  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [previewURL, setPreviewURL] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    strength: '',
    volume_ml: '',
    stock_quantity: 10,
    image_url: '',
    producer_id: 1,
  });

  const initialFormData = {
    title: '',
    description: '',
    price: '',
    category: '',
    strength: '',
    volume_ml: '',
    stock_quantity: 10,
    image_url: '',
    producer_id: 1,
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewURL(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = formData.image_url;
      if (file) {
        imageUrl = await uploadImage(file);
      }
      const updatedFormData = { ...formData, image_url: imageUrl };
      await createProduct(updatedFormData);
      setFormData(initialFormData);
      setFile(null);
      setPreviewURL('');
    } catch (err) {
      console.error('Failed to add product:', err);
    }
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
              name="title" 
              value={formData.title} 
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
                name="strength" 
                value={formData.strength} 
                onChange={handleChange} 
                placeholder="e.g. 13.5"
              />
            </div>
            <div className="form-group">
              <label>Volume *</label>
              <input 
                type="text" 
                name="volume_ml" 
                value={formData.volume_ml} 
                onChange={handleChange} 
                placeholder="e.g. 750"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Stock Quantity</label>
            <input 
              type="number" 
              name="stock_quantity" 
              value={formData.stock_quantity} 
              onChange={handleChange} 
              placeholder="10"
            />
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
