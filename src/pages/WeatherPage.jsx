// src/pages/WeatherPage.jsx
import React, { useState } from 'react';
import Weather from '../components/Weather';

const WeatherPage = () => {
    const [location, setLocation] = useState("New York");  // Default location

    return (
        <div>
            <h2>Weather Page</h2>
            <Weather location={location} />
        </div>
    );
};

export default WeatherPage;
