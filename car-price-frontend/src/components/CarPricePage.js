// CarPricePage.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CarPricePage.js'
import axios from 'axios';
import '../styles/CarPricePage.css';
import { getRecentCars } from '../api/marketplace';
import Navbar from '../components/Navbar';

function CarPricePage() {
  const [user, setUser] = useState(null); 
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [recentCars, setRecentCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
    // If token not present, redirect to login page
    window.location.href = '/';
  }
  else{
    const fetchUserData = async () => {
      try {
        // const token = localStorage.getItem("token");
        const res = await axios.get("http://127.0.0.1:8000/api/accounts/user/", {
          headers: { Authorization: `Token ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.log("Error fetching user data:", err);
      }
    };
    fetchUserData();
  }
  
  }, []);

  useEffect(() => {
    fetchRecentCars();
  }, []);

  const fetchRecentCars = async () => {
    try {
      const data = await getRecentCars();
      setRecentCars(data);
    } catch (error) {
      console.error('Error fetching recent cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePredictClick = () => {
    window.location.href = '/predict';
  };

  const handleMarketplaceClick = () => {
    navigate('/buy-cars');
  };

  const handleSellCarClick = () => {
    navigate('/sell-car');
  };



  const handleViewCarDetails = (carId) => {
    navigate(`/car/${carId}`);
  };

  return (
    <div className="car-price-page">
      <Navbar />
      {/* Welcome message */}
      {user && (
        <h1 className="welcome-message">
          Welcome back, {user.username}!
        </h1>
      )}

    
      {/* Main content */}
      <main className="main-content">
        <div className="action-buttons">
          <button
            className="predict-button"
            onClick={handlePredictClick}
          >
            Predict Price Now
          </button>
          <button
            className="marketplace-button"
            onClick={handleMarketplaceClick}
          >
            Browse Marketplace
          </button>
          <button
            className="sell-car-button"
            onClick={handleSellCarClick}
          >
            Sell Your Car
          </button>
        </div>

        {/* Recent Cars Section */}
        <div className="recent-cars-section">
          <h2>Recent Listings</h2>
          {loading ? (
            <div className="loading">Loading recent cars...</div>
          ) : recentCars.length === 0 ? (
            <div className="no-cars">
              <p>No cars listed yet.</p>
              <p>Be the first to list your car!</p>
            </div>
          ) : (
            <div className="recent-cars-grid">
              {recentCars.map(car => (
                <div key={car.id} className="recent-car-card" onClick={() => handleViewCarDetails(car.id)}>
                  <div className="car-image">
                    {car.image1 ? (
                      <img src={`http://127.0.0.1:8000${car.image1}`} alt={car.car_name} />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                  </div>
                  <div className="car-info">
                    <h3 className="car-name">{car.car_name}</h3>
                    <div className="car-price">₹{car.price} Lakh</div>
                    <div className="car-details">
                      <span>{car.model_year}</span>
                      <span>{car.kms_driven.toLocaleString()} km</span>
                      <span>{car.fuel_type}</span>
                    </div>
                    <div className="car-description">
                      {car.description.length > 80 
                        ? `${car.description.substring(0, 80)}...` 
                        : car.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Car Price Predictor | Developed by Parikshit Panchal | Semester 4 Practical</p>
      </footer>
    </div>
  );
}

export default CarPricePage;
