// src/components/SearchBar.jsx
import React, { useState } from 'react';
import '../styles/SearchBar.css'; // Nom de fichier corrigé

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault(); 
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar-container">
      <input
        type="text"
        placeholder="Entrez une ville"
        value={city}
        onChange={handleChange}
        className="city-input"
      />
      <button type="submit" className="ok-button">
        OK
      </button>
    </form>
  );
};

export default SearchBar;