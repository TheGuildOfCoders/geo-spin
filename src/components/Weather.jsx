// src/components/Weather.jsx

import React, { useEffect, useState } from 'react';
import './Weather.css'; // 🎨 Styles specific to the weather component

const Weather = ({ location }) => {
    // 🌤 State for the forecast data array
    const [weatherData, setWeatherData] = useState([]);
    // 📍 Displayed location info (used for the heading and map, if needed)
    const [displayedLocation, setDisplayedLocation] = useState({ name: "", lat: "", lon: "" });
    // ⏳ Tracks whether data is currently being loaded
    const [loading, setLoading] = useState(false);
    // ⚠️ Captures any errors during the fetch process
    const [error, setError] = useState(null);

    // 📦 Fetch weather data whenever the `location` prop changes
    useEffect(() => {
        if (location && location.trim() !== "") {
            fetchWeather(location);
        }
    }, [location]);

    // 🌐 Fetches weather data based on a location name
    const fetchWeather = async (locationName) => {
        setLoading(true); // 🔄 Begin loading
        setError(null);   // ❌ Clear previous errors

        try {
            // 📍 Step 1: Get coordinates for the location from Geoapify
            const geoRes = await fetch(
                `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(locationName)}&apiKey=${import.meta.env.VITE_GEOAPIFY_API_KEY}`
            );
            const geoData = await geoRes.json();

            if (!geoData.features || geoData.features.length === 0) {
                throw new Error("No location found for the given name.");
            }

            // 🧭 Extract latitude and longitude
            const { lat, lon } = geoData.features[0].properties;

            // 🌦 Step 2: Use coordinates to fetch weather data from the backend
            const weatherRes = await fetch(
                `${import.meta.env.VITE_BACKEND_URL}/api/weather/current?lat=${lat}&lon=${lon}`
            );

            if (!weatherRes.ok) {
                throw new Error("Failed to fetch weather data");
            }

            const data = await weatherRes.json();
            console.log("Weather data:", data); // 🛠 Debug output

            // ✅ Update component state with fetched data
            setWeatherData(data);
            setDisplayedLocation({ name: locationName, lat, lon });

        } catch (err) {
            // ⚠️ Handle and log any errors during fetch
            console.error("Error fetching weather:", err);
            setError(err.message);
            setWeatherData([]);
            setDisplayedLocation({ name: "", lat: "", lon: "" });
        } finally {
            setLoading(false); // ✅ Done loading
        }
    };

    return (
        <div className="weather-container">
            <h3>Weather for {displayedLocation.name}</h3>

            {/* 🌀 Loading or error messages */}
            {loading && <p>Loading weather data...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}

            {/* ☀️ Forecast cards */}
            <div className="weather-cards">
                {weatherData.map((day, index) => (
                    <div key={index} className="weather-card">
                        <h4>{new Date(day.date).toLocaleDateString()}</h4>
                        
                        {/* 🖼 Icon for weather condition */}
                        {day.icon && (
                            <img
                                src={`https://www.weatherbit.io/static/img/icons/${day.icon}.png`}
                                alt={day.forecast}
                                className="weather-icon"
                            />
                        )}

                        {/* 🌡 Forecast info */}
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

export default Weather; // 🚀 Makes the component available for import
