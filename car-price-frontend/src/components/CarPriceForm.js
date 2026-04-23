import React, { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CarPricePage.js'
import axios from 'axios';
import '../styles/CarPriceForm.css';
import './PredictionResult';
import Navbar from '../components/Navbar';



function CarPriceForm() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [formData, setFormData] = useState({
    Present_Price: '',
    Kms_Driven: '',
    Fuel_Type: '',
    Seller_Type: '',
    Transmission: '',
    Owner: '',
    Car_Age: ''
  });

  const [prediction, setPrediction] = useState(null);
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

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setPrediction(null);
    const requestData = {
      Present_Price: Number(formData.Present_Price),
      Kms_Driven: Number(formData.Kms_Driven),
      Fuel_Type: formData.Fuel_Type.charAt(0).toUpperCase() + formData.Fuel_Type.slice(1).toUpperCase(),
      Seller_Type: formData.Seller_Type.charAt(0).toUpperCase() + formData.Seller_Type.slice(1).toLowerCase(),
      Transmission: formData.Transmission.charAt(0).toUpperCase() + formData.Transmission.slice(1).toLowerCase(),
      Owner: Number(formData.Owner),
      Car_Age: Number(formData.Car_Age)
    };
    
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post('http://localhost:8000/api/predict/', requestData, {
        headers: {Authorization: `Token ${token}`,
         'Content-Type': 'application/json'}

      });

      console.log('Prediction response:', response.data);
      setPrediction(response.data.predicted_price);
    } catch (error) {
      console.error('Error:', error);
    }
  }
  const handlePredictClick = () => {
    window.location.href = '/predict';
  };

  return (
    <div>
      <Navbar />
      <div className="car-price-form">
      <h2>Car Price Prediction</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Present Price ($)</label>
          <input
            type="number"
            name="Present_Price"
            className="form-control"
            value={formData.Present_Price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Kilometers Driven</label>
          <input
            type="number"
            name="Kms_Driven"
            className="form-control"
            value={formData.Kms_Driven}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Fuel Type</label>
            <select
              name="Fuel_Type"
              className="form-control"
              value={formData.Fuel_Type}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="CNG">CNG</option>
            </select>
          </div>

          <div className="form-group">
            <label>Transmission</label>
            <select
              name="Transmission"
              className="form-control"
              value={formData.Transmission}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Seller Type</label>
            <select
              name="Seller_Type"
              className="form-control"
              value={formData.Seller_Type}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Dealer">Dealer</option>
              <option value="Individual">Individual</option>
            </select>
          </div>

          <div className="form-group">
            <label>Number of Owners</label>
            <input
              type="number"
              name="Owner"
              className="form-control"
              value={formData.Owner}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Car Age (years)</label>
          <input
            type="number"
            name="Car_Age"
            className="form-control"
            value={formData.Car_Age}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <button type="submit" className="btn-submit">
          Predict Price
        </button>
      </form>
      {prediction && (
        <div className="prediction-result">
          <h3>Predicted Price: ${prediction.toFixed(2)}</h3>
        </div>
      )}
      </div>
      <footer className="footer">
        <p>© 2025 Car Price Predictor | Developed by Parikshit Panchal | Semester 4 Practical</p>
      </footer>
    </div>
  );
}

export default CarPriceForm;