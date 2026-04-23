import React from 'react';

function PredictionResult({ prediction }) {
  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Predicted Selling Price: ₹ {prediction} Lakh</h2>
    </div>
  );
}

export default PredictionResult;


// import React, { useState } from 'react';
// import axios from 'axios';

// const PredictForm = () => {
//   const [formData, setFormData] = useState({
//     Present_Price: '',
//     Kms_Driven: '',
//     Fuel_Type: '',
//     Transmission: '',
//     Seller_Type: '',
//     Owner: '',
//     Car_Age: '',
//   });

//   const [prediction, setPrediction] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const token = localStorage.getItem("token");

//     try {
//       const response = await axios.post('http://127.0.0.1:8000/api/predict/', formData, {
//         headers: {
//           Authorization: `Token ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });
//       setPrediction(response.data.predicted_price);
//     } catch (error) {
//       console.error('Prediction failed:', error.response || error.message);
//     }
//   };

//   return (
//     <div>
//       <h2>Car Price Predictor</h2>
//       <form onSubmit={handleSubmit}>
//         <input type="text" name="Present_Price" placeholder="Present Price" onChange={handleChange} />
//         <input type="text" name="Kms_Driven" placeholder="Kms Driven" onChange={handleChange} />
//         <input type="text" name="Fuel_Type" placeholder="Fuel Type" onChange={handleChange} />
//         <input type="text" name="Transmission" placeholder="Transmission" onChange={handleChange} />
//         <input type="text" name="Seller_Type" placeholder="Seller Type" onChange={handleChange} />
//         <input type="text" name="Owner" placeholder="Owner" onChange={handleChange} />
//         <input type="text" name="Car_Age" placeholder="Car Age" onChange={handleChange} />
//         <button type="submit">Predict</button>
//       </form>

//       {prediction && (
//         <div>
//           <h3>Predicted Price: ₹{prediction} Lakhs</h3>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PredictForm;
