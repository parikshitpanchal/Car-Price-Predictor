import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/LoginForm.css";



const LoginForm = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/accounts/login/", formData);
      // const token = localStorage.getItem("token");
      // const res = await axios.get("http://127.0.0.1:8000/api/accounts/user/", {
//   headers: { Authorization: `Token ${token}` },
// });
      localStorage.setItem("token", res.data.token); // store token for future requests
      navigate("/CarPricePage"); // redirect to CarPricePage.js
    } catch (err) {
      setMessage("Login failed. Invalid credentials.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Log In</button>
      </form>
      {message && <p className="error-message">{message}</p>}
      <p>
        New user? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
};

export default LoginForm;
