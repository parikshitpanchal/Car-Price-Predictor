import React, { useEffect,useState } from 'react';
import { useNavigate, } from 'react-router-dom';
import axios from 'axios';
import '../styles/AboutUs.css'; 
import Navbar from '../components/Navbar';// Import your CSS styling

function AboutUs() {
  const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const [showProfile, setShowProfile] = useState(false);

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

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* About Us Content */}
      <div className="aboutus-container">
        <h1>About Us</h1>
        <p>
          Welcome to <strong>Car Price Predictor</strong>! This project allows users to:
        </p>
        <ul>
          <li>🔹 Predict the price of any car using Machine Learning models.</li>
          <li>🔹 Sell their cars seamlessly through the platform.</li>
          <li>🔹 Buy cars listed by other users with verified predicted prices.</li>
          <li>🔹 View their complete history of predicted car prices for future reference.</li>
        </ul>
        <p>
          Our mission is to provide a reliable, easy-to-use, and accurate car pricing system for buyers and sellers.
        </p>
        <p>
          Future enhancements include:
          <ul>
            <li>⭐ Integration with live market data for real-time pricing.</li>
            <li>⭐ User reviews and car rating systems.</li>
            <li>⭐ Admin dashboard for managing listed cars and users efficiently.</li>
          </ul>
        </p>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Car Price Predictor. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default AboutUs;
