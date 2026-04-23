// import React, { useState } from 'react';
import CarPriceForm from './components/CarPriceForm';
import SignupForm from './components/SignupForm';
import LoginForm from './components/LoginForm';
import CarPricePage from './components/CarPricePage';
import AboutUs from './components/AboutUs';
import PredictionHistory from './components/PredictionHistory';
import SellCar from './components/SellCar';
import BuyCars from './components/BuyCars';
import CarDetail from './components/CarDetail';
import MyCars from './components/MyCars';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  // const [prediction, setPrediction] = useState(null);

  return (
    // <Router>
    //   <Routes>
    //     <Route path="/" element={<CarPricePage />} />
        // <Route path="/predict" element={<CarPriceForm />} />
    //   </Routes>
    // </Router>
     <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/CarPricePage" element={<CarPricePage />} />
        <Route path="/predict" element={<CarPriceForm />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/history" element={<PredictionHistory/>} />
        {/* Marketplace Routes */}
        <Route path="/sell-car" element={<SellCar />} />
        <Route path="/buy-cars" element={<BuyCars />} />
        <Route path="/car/:id" element={<CarDetail />} />
        <Route path="/my-cars" element={<MyCars />} />
      </Routes>
    </Router>
  );
}

export default App;
