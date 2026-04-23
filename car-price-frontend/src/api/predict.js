import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const predictPrice = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/predict/`, formData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data.predicted_price;
  } catch (error) {
    console.error('Prediction API Error:', error);
    return null;
  }
};

export default predictPrice;
