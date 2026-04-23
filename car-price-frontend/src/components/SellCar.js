import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCarListing } from '../api/marketplace';
import '../styles/SellCar.css';

function SellCar() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    car_name: '',
    model_year: '',
    fuel_type: '',
    transmission: '',
    seller_type: '',
    owner: 1,
    kms_driven: '',
    price: '',
    description: '',
    contact_number: '',
    image1: null,
    image2: null,
  });
  const [imagePreview1, setImagePreview1] = useState(null);
  const [imagePreview2, setImagePreview2] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e, imageNumber) => {
    const file = e.target.files[0];
    if (file) {
      if (imageNumber === 1) {
        setFormData(prev => ({ ...prev, image1: file }));
        setImagePreview1(URL.createObjectURL(file));
      } else {
        setFormData(prev => ({ ...prev, image2: file }));
        setImagePreview2(URL.createObjectURL(file));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await createCarListing(formData);
      alert('Car listed successfully!');
      navigate('/buy-cars');
    } catch (error) {
      setError('Failed to create listing. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sell-car-container">
      <div className="sell-car-content">
        <h1>Sell Your Car</h1>
        <p className="subtitle">List your car for sale in our marketplace</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="sell-car-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="car_name">Car Name / Brand *</label>
              <input
                type="text"
                id="car_name"
                name="car_name"
                value={formData.car_name}
                onChange={handleInputChange}
                required
                placeholder="e.g., Honda City, Maruti Swift"
              />
            </div>

            <div className="form-group">
              <label htmlFor="model_year">Model Year *</label>
              <input
                type="number"
                id="model_year"
                name="model_year"
                value={formData.model_year}
                onChange={handleInputChange}
                required
                min="1990"
                max="2025"
                placeholder="e.g., 2020"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fuel_type">Fuel Type *</label>
              <select
                id="fuel_type"
                name="fuel_type"
                value={formData.fuel_type}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Fuel Type</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="transmission">Transmission *</label>
              <select
                id="transmission"
                name="transmission"
                value={formData.transmission}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Transmission</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="seller_type">Seller Type *</label>
              <select
                id="seller_type"
                name="seller_type"
                value={formData.seller_type}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Seller Type</option>
                <option value="Individual">Individual</option>
                <option value="Dealer">Dealer</option>
                <option value="Trustmark Dealer">Trustmark Dealer</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="owner">Number of Owners *</label>
              <input
                type="number"
                id="owner"
                name="owner"
                value={formData.owner}
                onChange={handleInputChange}
                required
                min="1"
                max="5"
                placeholder="e.g., 1"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="kms_driven">Kms Driven *</label>
              <input
                type="number"
                id="kms_driven"
                name="kms_driven"
                value={formData.kms_driven}
                onChange={handleInputChange}
                required
                min="0"
                placeholder="e.g., 50000"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Price (Lakh ₹) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                min="0"
                step="0.01"
                placeholder="e.g., 5.50"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact_number">Contact Number</label>
            <input
              type="tel"
              id="contact_number"
              name="contact_number"
              value={formData.contact_number}
              onChange={handleInputChange}
              placeholder="e.g., 9876543210"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows="4"
              placeholder="Describe your car's condition, features, reason for selling, etc."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="image1">Car Image 1 *</label>
              <input
                type="file"
                id="image1"
                name="image1"
                onChange={(e) => handleImageChange(e, 1)}
                accept="image/*"
                required
              />
              {imagePreview1 && (
                <div className="image-preview">
                  <img src={imagePreview1} alt="Preview 1" />
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="image2">Car Image 2 (Optional)</label>
              <input
                type="file"
                id="image2"
                name="image2"
                onChange={(e) => handleImageChange(e, 2)}
                accept="image/*"
              />
              {imagePreview2 && (
                <div className="image-preview">
                  <img src={imagePreview2} alt="Preview 2" />
                </div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/carpricepage')}
              className="cancel-btn"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Listing Car...' : 'List Car for Sale'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SellCar; 