// src/pages/WeatherPage.jsx
import React, { useState, useEffect } from 'react';
import Weather from '../components/Weather';  // Component that fetches and displays weather info
import './WeatherPage.css';

const WeatherPage = ({ searchTerm }) => {
    // State to hold the current location input by the user or passed via props
    const [location, setLocation] = useState('');

    // On initial load or when searchTerm changes, update the location state
    useEffect(() => {
        if (searchTerm) {
            setLocation(searchTerm);
        }
    }, [searchTerm]);

    // Handler for input changes in the location text field
    const handleLocationChange = (e) => {
        setLocation(e.target.value);
    };

    return (
        <div className="weather-page-wrapper">
            <div className="weather-page">
                <h2>Weather Forecast</h2>

                {/* Input for entering a location to fetch weather */}
                <label>
                    Enter location:
                    <input
                        type="text"
                        value={location}
                        onChange={handleLocationChange}
                        placeholder="City, address, etc."
                    />
                </label>

                {/* Render the Weather component, passing the current location */}
                <div className="weather-cards">
                    <Weather location={location} />
                </div>
            </div>
        </div>
    );
};

export default WeatherPage;
