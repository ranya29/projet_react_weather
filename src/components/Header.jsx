// src/components/Header.jsx
import React from 'react';
import '../styles/Header.css'; // Nom de fichier corrigé

const Header = () => {
  const dateOptions = { day: '2-digit', month: 'short', year: 'numeric' };
  const currentDate = new Date().toLocaleDateString('fr-FR', dateOptions);

  return (
    <header className="weather-header">
      <div className="title-container">
        {/* Utilisation d'un asset pour le logo */}
        <img 
          src="/assets/weather-icon.png" 
          alt="App Logo" 
          className="app-logo-icon" 
          style={{ width: '35px', height: '35px', marginRight: '10px' }}
        /> 
        <h1 className="app-title">My Weather App</h1>
      </div>
      <div className="current-date">{currentDate}</div>
    </header>
  );
};

export default Header;git remote -v
