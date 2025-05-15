// src/pages/WeatherPage.jsx
import React, { useState } from 'react';
import Weather from '../components/Weather';
import './WeatherPage.css';

const WeatherPage = () => {
    const [location, setLocation] = useState(''); // Default location

    const handleLocationChange = (e) => {
        setLocation(e.target.value);
    };

    return (
        <div className="weather-page">
            <h2>Weather Forecast</h2>
            <label>
                Enter location:
                <input
                    type="text"
                    value={location}
                    onChange={handleLocationChange}
                    placeholder="City, address, etc."
                    style={{ marginLeft: '8px', padding: '4px' }}
                />
            </label>

            <Weather location={location} />
        </div>
    );
};

export default WeatherPage;
