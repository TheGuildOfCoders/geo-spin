// src/pages/WeatherPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Weather from '../components/Weather'; // Correct import path
import './WeatherPage.css';

const WeatherPage = ({ searchTerm }) => {
  const { location: routeLocation } = useParams();
  const [inputValue, setInputValue] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    const fallbackLocation = searchTerm || routeLocation;
    if (fallbackLocation) {
      const trimmed = fallbackLocation.trim();
      setInputValue(trimmed);
      setLocation(trimmed);
    } else {
      // If no location from route or searchTerm, default to a sensible value
      setInputValue('New York');
      setLocation('New York');
    }
  }, [searchTerm, routeLocation]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearch = () => {
    const trimmed = inputValue.trim();
    if (trimmed) {
      setLocation(trimmed);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="weather-page-wrapper">
      <div className="weather-page">
        <h2>Weather Forecast</h2>

        <label>
          Enter location:
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="City, address, etc."
          />
        </label>
        <button onClick={handleSearch}>Search</button>

        {location ? ( // Only render weather components if a location is set
          <>
            <div className="current-weather-container">
              {/* This Weather component will fetch and display current weather */}
              <Weather location={location} />
            </div>
            <div className="forecast-section">
              <h3>5-Day Forecast</h3>
              <div className="weather-cards">
                {/* This Weather component will fetch and display only the forecast */}
                <Weather location={location} showForecastOnly />
              </div>
            </div>
          </>
        ) : (
          <p>Please enter a location to view weather information.</p>
        )}
      </div>
    </div>
  );
};

export default WeatherPage;