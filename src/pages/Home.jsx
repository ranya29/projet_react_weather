// src/pages/Home.jsx
import React from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';

// Page d'accueil (agrège les composants météo)
const Home = ({ weatherData, handleSearch }) => {
  return (
    <div className="home-page">
      <Header />
      <SearchBar onSearch={handleSearch} />
      
      <div className="weather-cards-list">
        {weatherData.map((data, index) => (
          <WeatherCard 
            key={index}
            city={data.city}
            temperature={data.temperature}
            condition={data.condition}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;