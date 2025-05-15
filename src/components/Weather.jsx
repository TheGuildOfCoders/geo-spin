// src/components/Weather.jsx

import React, { useEffect, useState } from 'react';
import './Weather.css';

const Weather = ({ location }) => {
    const [weatherData, setWeatherData] = useState([]);
    const [displayedLocation, setDisplayedLocation] = useState({ name: "", lat: "", lon: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (location) fetchWeather(location);
    }, [location]);

    const fetchWeather = async (locationName) => {
        setLoading(true);
        setError(null);
        try {
            // Fetch coordinates from Geoapify
            const geoRes = await fetch(
                `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(locationName)}&apiKey=${import.meta.env.VITE_GEOAPIFY_API_KEY}`
            );
            const geoData = await geoRes.json();
            const { lat, lon } = geoData.features[0].properties;

            // Fetch weather from Weatherbit
            const weatherRes = await fetch(
                `https://api.weatherbit.io/v2.0/forecast/daily?lat=${lat}&lon=${lon}&key=${import.meta.env.VITE_WEATHER_API_KEY}`
            );
            if (!weatherRes.ok) throw new Error("Failed to fetch weather data");

            const weatherData = await weatherRes.json();

            // Parse weather data
            const parsedWeather = weatherData.data.map(day => ({
                date: day.datetime,
                forecast: day.weather.description,
                temperature: day.temp,
                minTemp: day.min_temp,
                maxTemp: day.max_temp,
                humidity: day.rh,
                windSpeed: day.wind_spd
            }));

            setWeatherData(parsedWeather);
            setDisplayedLocation({ name: locationName, lat, lon });
        } catch (err) {
            console.error(err);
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
                        <p>{day.forecast}</p>
                        <p>Temp: {day.temperature}°F</p>
                        <p>Min: {day.minTemp}°F | Max: {day.maxTemp}°F</p>
                        <p>Humidity: {day.humidity}%</p>
                        <p>Wind: {day.windSpeed} mph</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Weather;
