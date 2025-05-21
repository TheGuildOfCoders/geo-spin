// src/components/Weather.jsx

import React, { useEffect, useState } from 'react';
import './Weather.css';

const Weather = ({ location }) => {
    const [weatherData, setWeatherData] = useState([]);
    const [displayedLocation, setDisplayedLocation] = useState({ name: "", lat: "", lon: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (location && location.trim() !== "") {
            fetchWeather(location);
        }
    }, [location]);

    const fetchWeather = async (locationName) => {
        setLoading(true);
        setError(null);

        try {
            const geoRes = await fetch(
                `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(locationName)}&apiKey=${import.meta.env.VITE_GEOAPIFY_API_KEY}`
            );
            const geoData = await geoRes.json();

            if (!geoData.features || geoData.features.length === 0) {
                throw new Error("No location found for the given name.");
            }

            const { lat, lon } = geoData.features[0].properties;

            const weatherRes = await fetch(
                `${import.meta.env.VITE_BACKEND_URL}/api/weather/current?lat=${lat}&lon=${lon}`
            );

            if (!weatherRes.ok) {
                throw new Error("Failed to fetch weather data");
            }

            const data = await weatherRes.json();
             console.log("Weather data:", data);

            setWeatherData(data);
            setDisplayedLocation({ name: locationName, lat, lon });

        } catch (err) {
            console.error("Error fetching weather:", err);
            setError(err.message);
            setWeatherData([]);
            setDisplayedLocation({ name: "", lat: "", lon: "" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="weather-container">
            <h3>Weather for {displayedLocation.name}</h3>

            {loading && <p>Loading weather data...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}

            <div className="weather-cards">
                {weatherData.map((day, index) => (
                    <div key={index} className="weather-card">
                        <h4>{new Date(day.date).toLocaleDateString()}</h4>
                        {/* Weather icon */}
                        {day.icon && (
                            <img
                                src={`https://www.weatherbit.io/static/img/icons/${day.icon}.png`}
                                alt={day.forecast}
                                className="weather-icon"
                            />
                        )}
                        <p>{day.forecast}</p>
                        <p>Temp: {day.temperature}°F</p>
                        <p>Humidity: {day.humidity}%</p>
                        <p>Wind: {day.windSpeed} mph</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Weather;
