import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCars } from '../api/marketplace';
import "../styles/NavbarFooter.css";
import axios from 'axios';
import '../styles/BuyCars.css';
import Navbar from '../components/Navbar';

function BuyCars() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    fuel_type: '',
    transmission: '',
    min_price: '',
    max_price: '',
    min_year: '',
    max_year: '',
  });

  useEffect(() => {
    fetchCars();
  }, []);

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

  const fetchCars = async () => {
    try {
      setLoading(true);
      const data = await getAllCars();
      setCars(data);
    } catch (error) {
      setError('Failed to fetch cars. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };


  const handleProfileClick = () => {
    setShowProfile(!showProfile);
  };
   const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    window.location.href = '/'; // redirect to your login page route
  };

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.car_name.toLowerCase().includes(filters.search.toLowerCase()) ||
                         car.description.toLowerCase().includes(filters.search.toLowerCase());
    const matchesFuel = !filters.fuel_type || car.fuel_type === filters.fuel_type;
    const matchesTransmission = !filters.transmission || car.transmission === filters.transmission;
    const matchesMinPrice = !filters.min_price || parseFloat(car.price) >= parseFloat(filters.min_price);
    const matchesMaxPrice = !filters.max_price || parseFloat(car.price) <= parseFloat(filters.max_price);
    const matchesMinYear = !filters.min_year || car.model_year >= parseInt(filters.min_year);
    const matchesMaxYear = !filters.max_year || car.model_year <= parseInt(filters.max_year);

    return matchesSearch && matchesFuel && matchesTransmission && 
           matchesMinPrice && matchesMaxPrice && matchesMinYear && matchesMaxYear;
  });

  const handleViewDetails = (carId) => {
    navigate(`/car/${carId}`);
  };

  const handleSellCar = () => {
    navigate('/sell-car');
  };

  if (loading) {
    return (
      <div className="buy-cars-container">
        <div className="loading">Loading cars...</div>
      </div>
    );
  }

  return (
    <div className="buy-cars-container">
      <div className="buy-cars-header">
      <Navbar />
        <h1>Car Marketplace</h1>
        <p>Find your perfect car from our listings</p>
        <button onClick={handleSellCar} className="sell-car-btn">
          Sell Your Car
        </button>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <h3>Filters</h3>
        <div className="filters-grid">
          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
              placeholder="Search by car name or description..."
            />
          </div>

          <div className="filter-group">
            <label>Fuel Type</label>
            <select name="fuel_type" value={filters.fuel_type} onChange={handleFilterChange}>
              <option value="">All Fuel Types</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="CNG">CNG</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Transmission</label>
            <select name="transmission" value={filters.transmission} onChange={handleFilterChange}>
              <option value="">All Transmissions</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Min Price (Lakh)</label>
            <input
              type="number"
              name="min_price"
              value={filters.min_price}
              onChange={handleFilterChange}
              placeholder="Min price"
              min="0"
            />
          </div>

          <div className="filter-group">
            <label>Max Price (Lakh)</label>
            <input
              type="number"
              name="max_price"
              value={filters.max_price}
              onChange={handleFilterChange}
              placeholder="Max price"
              min="0"
            />
          </div>

          <div className="filter-group">
            <label>Min Year</label>
            <input
              type="number"
              name="min_year"
              value={filters.min_year}
              onChange={handleFilterChange}
              placeholder="Min year"
              min="1990"
              max="2025"
            />
          </div>

          <div className="filter-group">
            <label>Max Year</label>
            <input
              type="number"
              name="max_year"
              value={filters.max_year}
              onChange={handleFilterChange}
              placeholder="Max year"
              min="1990"
              max="2025"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="results-section">
        <h3>Available Cars ({filteredCars.length})</h3>
        
        {error && <div className="error-message">{error}</div>}
        
        {filteredCars.length === 0 ? (
          <div className="no-cars">
            <p>No cars found matching your criteria.</p>
            <p>Try adjusting your filters or check back later for new listings.</p>
          </div>
        ) : (
          <div className="cars-grid">
            {filteredCars.map(car => (
              <div key={car.id} className="car-card">
                <div className="car-image">
                  {car.image1 ? (
                    <img src={`http://127.0.0.1:8000${car.image1}`} alt={car.car_name} />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </div>
                
                <div className="car-info">
                  <h4 className="car-name">{car.car_name}</h4>
                  <div className="car-price">₹{car.price} Lakh</div>
                  
                  <div className="car-details">
                    <span className="detail-item">
                      <strong>Year:</strong> {car.model_year}
                    </span>
                    <span className="detail-item">
                      <strong>Kms:</strong> {car.kms_driven.toLocaleString()}
                    </span>
                    <span className="detail-item">
                      <strong>Fuel:</strong> {car.fuel_type}
                    </span>
                    <span className="detail-item">
                      <strong>Transmission:</strong> {car.transmission}
                    </span>
                  </div>
                  
                  <div className="car-description">
                    {car.description.length > 100 
                      ? `${car.description.substring(0, 100)}...` 
                      : car.description}
                  </div>
                  
                  <div className="seller-info">
                    <span>Seller: {car.user_username}</span>
                    <span>Type: {car.seller_type}</span>
                  </div>
                  
                  <button 
                    onClick={() => handleViewDetails(car.id)}
                    className="view-details-btn"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
       {/* Footer */}
       <footer className="footer">
        <p>© 2025 Car Price Predictor | Developed by Parikshit Panchal | Semester 4 Practical</p>
      </footer>
    </div>
  );
}

export default BuyCars; 