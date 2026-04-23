// Navbar.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/NavbarFooter.css';

function Navbar() {
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Load theme preference from localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
      document.body.setAttribute('data-theme', savedTheme);
    } else {
      // Default to light mode
      document.body.setAttribute('data-theme', 'light');
    }

    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const res = await axios.get("http://127.0.0.1:8000/api/accounts/user/", {
            headers: { Authorization: `Token ${token}` },
          });
          setUser(res.data);
        } catch (err) {
          console.error("Error fetching user data:", err);
        }
      }
    };

    fetchUserData();
  }, []);

  const handleProfileClick = () => {
    setShowProfile(!showProfile);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    window.location.href = '/';
  };

  const toggleTheme = () => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    setIsDarkMode(!isDarkMode);
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-title">Car Price Predictor</div>
        <ul className="nav-items">
          <li className="nav-item" onClick={() => navigate('/carpricepage')}>Home</li>
          <li className="nav-item" onClick={() => navigate('/aboutus')}>About Us</li>
          <li className="nav-item" onClick={() => navigate('/my-cars')}>My Cars</li>
          <li className="nav-item" onClick={handleProfileClick}>Profile</li>
          <li className="nav-item theme-toggle" onClick={toggleTheme}>
            <div className="toggle-container">
              <div className={`toggle-slider ${isDarkMode ? 'dark' : 'light'}`}>
                <span className="toggle-icon">
                  {isDarkMode ? '🌙' : '☀️'}
                </span>
              </div>
            </div>
          </li>
        </ul>
      </nav>

      {showProfile && user && (
        <div className="profile-card">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <button onClick={() => navigate('/history')} className="history-btn">View Prediction History</button>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      )}
    </>
  );
}

export default Navbar;
