import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserCars, deleteCar, updateCar } from '../api/marketplace';
import axios from 'axios';
import '../styles/MyCars.css';
import Navbar from './Navbar';

function MyCars() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingCar, setEditingCar] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = '/';
    } else {
      const fetchUserData = async () => {
        try {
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
    fetchUserCars();
  }, []);

  // Add/remove body class when modal is open
  useEffect(() => {
    if (editingCar) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [editingCar]);

  const fetchUserCars = async () => {
    try {
      setLoading(true);
      const data = await getUserCars();
      setCars(data);
    } catch (error) {
      setError('Failed to fetch your cars. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (car) => {
    setEditingCar(car);
    setEditFormData({
      car_name: car.car_name,
      model_year: car.model_year,
      fuel_type: car.fuel_type,
      transmission: car.transmission,
      seller_type: car.seller_type,
      owner: car.owner,
      kms_driven: car.kms_driven,
      price: car.price,
      description: car.description,
      contact_number: car.contact_number || '',
    });
  };

  const handleEditCancel = () => {
    setEditingCar(null);
    setEditFormData({});
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditSubmit = async (carId) => {
    try {
      await updateCar(carId, editFormData);
      setEditingCar(null);
      setEditFormData({});
      // Refresh the cars list
      await fetchUserCars();
      alert('Car updated successfully!');
    } catch (error) {
      alert('Failed to update car. Please try again.');
      console.error('Error updating car:', error);
    }
  };

  const handleDeleteClick = async (carId) => {
    if (window.confirm('Are you sure you want to delete this car listing?')) {
      try {
        await deleteCar(carId);
        await fetchUserCars();
        alert('Car deleted successfully!');
      } catch (error) {
        alert('Failed to delete car. Please try again.');
      }
    }
  };

  const handleViewDetails = (carId) => {
    navigate(`/car/${carId}`);
  };

  if (loading) {
    return (
      <div className="my-cars-container">
        <Navbar />
        <div className="loading">Loading your cars...</div>
      </div>
    );
  }

  return (
    <div className="my-cars-container">
      <Navbar />
      <div className="my-cars-content">
        <h1>My Cars</h1>
        <p className="subtitle">Manage your car listings</p>

        {error && <div className="error-message">{error}</div>}

        {cars.length === 0 ? (
          <div className="no-cars">
            <p>You haven't listed any cars yet.</p>
            <button 
              onClick={() => navigate('/sell-car')}
              className="sell-car-btn"
            >
              List Your First Car
            </button>
          </div>
        ) : (
          <div className="cars-grid">
            {cars.map((car) => (
              <div key={car.id} className="car-card">
                <div className="car-image">
                  {car.image1 ? (
                    <img 
                      src={`http://127.0.0.1:8000${car.image1}`} 
                      alt={car.car_name}
                      onError={(e) => {
                        e.target.src = '/placeholder-car.jpg';
                      }}
                    />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </div>
                
                <div className="car-details">
                  <h3>{car.car_name}</h3>
                  <p className="year">{car.model_year}</p>
                  <p className="price">₹{car.price} Lakh</p>
                  <p className="kms">{car.kms_driven.toLocaleString()} km</p>
                  <p className="fuel">{car.fuel_type} • {car.transmission}</p>
                  <p className="seller">{car.seller_type}</p>
                  
                  <div className="car-actions">
                    <button 
                      onClick={() => handleViewDetails(car.id)}
                      className="view-btn"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => handleEditClick(car)}
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteClick(car.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Edit Form Modal */}
                {editingCar && editingCar.id === car.id && (
                  <div className="edit-modal" onClick={(e) => {
                    if (e.target.className === 'edit-modal') {
                      handleEditCancel();
                    }
                  }}>
                    <div className="edit-modal-content" onClick={(e) => e.stopPropagation()}>
                      <div className="modal-header">
                        <h3>Edit Car Details</h3>
                        <button 
                          type="button" 
                          onClick={handleEditCancel}
                          className="close-btn"
                        >
                          ×
                        </button>
                      </div>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        handleEditSubmit(car.id);
                      }}>
                        <div className="form-row">
                          <div className="form-group">
                            <label>Car Name</label>
                            <input
                              type="text"
                              name="car_name"
                              value={editFormData.car_name || ''}
                              onChange={handleEditInputChange}
                              required
                            />
                          </div>
                          <div className="form-group">
                            <label>Model Year</label>
                            <input
                              type="number"
                              name="model_year"
                              value={editFormData.model_year || ''}
                              onChange={handleEditInputChange}
                              required
                              min="1990"
                              max="2025"
                            />
                          </div>
                        </div>

                        <div className="form-row">
                          <div className="form-group">
                            <label>Fuel Type</label>
                            <select
                              name="fuel_type"
                              value={editFormData.fuel_type || ''}
                              onChange={handleEditInputChange}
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
                            <label>Transmission</label>
                            <select
                              name="transmission"
                              value={editFormData.transmission || ''}
                              onChange={handleEditInputChange}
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
                            <label>Seller Type</label>
                            <select
                              name="seller_type"
                              value={editFormData.seller_type || ''}
                              onChange={handleEditInputChange}
                              required
                            >
                              <option value="">Select Seller Type</option>
                              <option value="Individual">Individual</option>
                              <option value="Dealer">Dealer</option>
                              <option value="Trustmark Dealer">Trustmark Dealer</option>
                            </select>
                          </div>
                          <div className="form-group">
                            <label>Number of Owners</label>
                            <input
                              type="number"
                              name="owner"
                              value={editFormData.owner || ''}
                              onChange={handleEditInputChange}
                              required
                              min="1"
                              max="5"
                            />
                          </div>
                        </div>

                        <div className="form-row">
                          <div className="form-group">
                            <label>Price (Lakh ₹)</label>
                            <input
                              type="number"
                              name="price"
                              value={editFormData.price || ''}
                              onChange={handleEditInputChange}
                              required
                              min="0"
                              step="0.01"
                            />
                          </div>
                          <div className="form-group">
                            <label>Kms Driven</label>
                            <input
                              type="number"
                              name="kms_driven"
                              value={editFormData.kms_driven || ''}
                              onChange={handleEditInputChange}
                              required
                              min="0"
                            />
                          </div>
                        </div>

                        <div className="form-group">
                          <label>Contact Number</label>
                          <input
                            type="tel"
                            name="contact_number"
                            value={editFormData.contact_number || ''}
                            onChange={handleEditInputChange}
                            placeholder="e.g., 9876543210"
                          />
                        </div>

                        <div className="form-group">
                          <label>Description</label>
                          <textarea
                            name="description"
                            value={editFormData.description || ''}
                            onChange={handleEditInputChange}
                            required
                            rows="4"
                            placeholder="Describe your car's condition, features, reason for selling, etc."
                          />
                        </div>

                        <div className="edit-actions">
                          <button type="button" onClick={handleEditCancel} className="cancel-btn">
                            Cancel
                          </button>
                          <button type="submit" className="save-btn">
                            Save Changes
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyCars; 