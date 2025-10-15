// src/App.js
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar'; // <-- CECI EST SUPPRIMÉ
// Pages
import Home from './pages/Home';
import NotFound from './pages/NotFound';

import './styles/App.css'; 

function App() {
  // ... (Logique et états restent inchangés)
  const [weatherData, ] = useState([
    { city: 'Tunis', temperature: '23C', condition: 'Clair', temp_celsius: 23 },
    { city: 'Nabeul', temperature: '20C', condition: 'Pluie', temp_celsius: 20 },
    { city: 'sousse', temperature: '20C', condition: 'Pluie', temp_celsius: 20 },
    { city: 'gafsa', temperature: '26C', condition: 'Clair', temp_celsius: 20 },
    { city: 'ariana', temperature: '20C', condition: 'Pluie', temp_celsius: 20 },

  ]);
  const [setCurrentCity] = useState(''); 

  const handleSearch = (city) => {
    setCurrentCity(city);
    console.log(`Recherche demandée pour : ${city}`);
    // ...
  };

  return (
    <div className="app-container">
      <div className="weather-app-layout">
        
        {/* <Navbar />  <-- CECI EST SUPPRIMÉ */}
        
        <Routes>
          <Route path="/" element={<Home 
            weatherData={weatherData} 
            handleSearch={handleSearch} 
          />} />
          
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;