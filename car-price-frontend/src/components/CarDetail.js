import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCarDetail } from '../api/marketplace';
import '../styles/CarDetail.css';

function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchCarDetails();
  }, [id]);

  const fetchCarDetails = async () => {
    try {
      setLoading(true);
      const data = await getCarDetail(id);
      setCar(data);
    } catch (error) {
      setError('Failed to fetch car details. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (index) => {
    setCurrentImageIndex(index);
  };

  const getImages = () => {
    const images = [];
    if (car?.image1) images.push(car.image1);
    if (car?.image2) images.push(car.image2);
    return images;
  };

  const formatPrice = (price) => {
    return `₹${price} Lakh`;
  };

  const formatKms = (kms) => {
    return kms.toLocaleString();
  };

  if (loading) {
    return (
      <div className="car-detail-container">
        <div className="loading">Loading car details...</div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="car-detail-container">
        <div className="error-message">
          {error || 'Car not found'}
        </div>
        <button onClick={() => navigate('/buy-cars')} className="back-btn">
          Back to Marketplace
        </button>
      </div>
    );
  }

  const images = getImages();

  return (
    <div className="car-detail-container">
      <div className="car-detail-content">
        <div className="car-detail-header">
          <button onClick={() => navigate('/buy-cars')} className="back-btn">
            ← Back to Marketplace
          </button>
          <h1>{car.car_name}</h1>
          <div className="car-price">{formatPrice(car.price)}</div>
        </div>

        <div className="car-detail-main">
          {/* Image Section */}
          <div className="car-images-section">
            <div className="main-image">
              {images.length > 0 ? (
                <img 
                  src={`http://127.0.0.1:8000${images[currentImageIndex]}`} 
                  alt={car.car_name} 
                />
              ) : (
                <div className="no-image">No Image Available</div>
              )}
            </div>
            
            {images.length > 1 && (
              <div className="image-thumbnails">
                {images.map((image, index) => (
                  <img
                    key={index}
                    src={`http://127.0.0.1:8000${image}`}
                    alt={`${car.car_name} ${index + 1}`}
                    className={currentImageIndex === index ? 'active' : ''}
                    onClick={() => handleImageChange(index)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Car Details Section */}
          <div className="car-details-section">
            <div className="car-specs">
              <h3>Car Specifications</h3>
              <div className="specs-grid">
                <div className="spec-item">
                  <span className="spec-label">Model Year:</span>
                  <span className="spec-value">{car.model_year}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Kms Driven:</span>
                  <span className="spec-value">{formatKms(car.kms_driven)}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Fuel Type:</span>
                  <span className="spec-value">{car.fuel_type}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Transmission:</span>
                  <span className="spec-value">{car.transmission}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Number of Owners:</span>
                  <span className="spec-value">{car.owner}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Seller Type:</span>
                  <span className="spec-value">{car.seller_type}</span>
                </div>
              </div>
            </div>

            <div className="car-description">
              <h3>Description</h3>
              <p>{car.description}</p>
            </div>

            <div className="seller-info">
              <h3>Seller Information</h3>
              <div className="seller-details">
                <div className="seller-item">
                  <span className="seller-label">Seller Name:</span>
                  <span className="seller-value">{car.user_username}</span>
                </div>
                {car.contact_number && (
                  <div className="seller-item">
                    <span className="seller-label">Contact Number:</span>
                    <span className="seller-value">{car.contact_number}</span>
                  </div>
                )}
                <div className="seller-item">
                  <span className="seller-label">Seller Type:</span>
                  <span className="seller-value">{car.seller_type}</span>
                </div>
                <div className="seller-item">
                  <span className="seller-label">Listed On:</span>
                  <span className="seller-value">
                    {new Date(car.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              {car.contact_number && (
                <button 
                  className="contact-btn"
                  onClick={() => window.open(`tel:${car.contact_number}`)}
                >
                  📞 Call Seller
                </button>
              )}
              <button 
                className="whatsapp-btn"
                onClick={() => {
                  const message = `Hi, I'm interested in your ${car.car_name} (${car.model_year}) listed for ${formatPrice(car.price)}. Can you provide more details?`;
                  const whatsappUrl = `https://wa.me/91${car.contact_number}?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                disabled={!car.contact_number}
              >
                💬 WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetail; 