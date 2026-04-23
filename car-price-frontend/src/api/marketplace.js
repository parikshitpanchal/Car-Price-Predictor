import axios from 'axios';

const API_BASE_URL = `${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/api`;

// Get recent cars for homepage
export const getRecentCars = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/cars/recent/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching recent cars:', error);
    throw error;
  }
};

// Get all cars for marketplace
export const getAllCars = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/cars/all/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching all cars:', error);
    throw error;
  }
};

// Get car details
export const getCarDetail = async (carId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/cars/${carId}/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching car details:', error);
    throw error;
  }
};

// Create new car listing
export const createCarListing = async (carData) => {
  try {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    
    // Append all form data
    Object.keys(carData).forEach(key => {
      if (key === 'image1' || key === 'image2') {
        if (carData[key]) {
          formData.append(key, carData[key]);
        }
      } else {
        formData.append(key, carData[key]);
      }
    });

    const response = await axios.post(`${API_BASE_URL}/cars/create/`, formData, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating car listing:', error);
    throw error;
  }
};

// Get user's cars
export const getUserCars = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_BASE_URL}/cars/my/`, {
      headers: {
        'Authorization': `Token ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching user cars:', error);
    throw error;
  }
};

// Update car details
export const updateCar = async (carId, carData) => {
  try {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    
    // Append all form data
    Object.keys(carData).forEach(key => {
      if (key === 'image1' || key === 'image2') {
        if (carData[key]) {
          formData.append(key, carData[key]);
        }
      } else {
        formData.append(key, carData[key]);
      }
    });

    const response = await axios.put(`${API_BASE_URL}/cars/${carId}/update/`, formData, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error updating car:', error);
    throw error;
  }
};

// Delete car
export const deleteCar = async (carId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.delete(`${API_BASE_URL}/cars/${carId}/delete/`, {
      headers: {
        'Authorization': `Token ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error deleting car:', error);
    throw error;
  }
}; 