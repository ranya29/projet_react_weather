// src/components/WeatherCard.jsx
import React from 'react';
import '../styles/WeatherCard.css'; 

const getStaticIconPath = (condition) => {
  // Les conditions "Loading" sera utilisée pour la carte temporaire
  switch (condition.toLowerCase()) {
    case 'clair':
      return '/assets/sun.png';    
    case 'pluie':
      return '/assets/rain.png';   
    case 'nuageux':
    case 'loading': 
      return '/assets/cloud.png';  
    default:
      return '/assets/default.png'; 
  }
};

const WeatherCard = ({ city, temperature, condition }) => {
  const iconPath = getStaticIconPath(condition);

  return (
    <div className={`weather-card ${condition.toLowerCase()}`}>
      
      <div className="city-temp">
        <h2 className="city-name">{city}</h2>
        <p className="temperature">{temperature}</p>
      </div>
      
      <div className="weather-details">
        <img 
          src={iconPath} 
          alt={condition} 
          className="weather-icon-large-img" 
        />
        <p className="condition-text">{condition}</p>
      </div>
      
    </div>
  );
};

export default WeatherCard;