import React, { useEffect, useState } from 'react';
import { Container, Card } from 'react-bootstrap';
import './Weather.css';

const Weather = ({ location }) => {
    const [weatherData, setWeatherData] = useState([]);
    const [searchLocation, setSearchLocation] = useState(location || "New York");
    const WEATHER_API_KEY = "9ccc0b5541ed4d5c8869a08a8162e263";

    useEffect(() => {
        fetchWeather(searchLocation);
    }, [searchLocation]);

    const fetchWeather = async (city) => {
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=imperial&appid=${WEATHER_API_KEY}`
            );
            const data = await response.json();

            // Extract the weather data for the next 5 days (every 24 hours)
            const dailyData = data.list.filter((_, index) => index % 8 === 0);
            setWeatherData(dailyData);
        } catch (error) {
            console.error("Error fetching weather data:", error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchWeather(searchLocation);
    };

    return (
        <div className="weather-container">
            <h3>Weather Forecast</h3>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Enter city name"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            <div className="weather-cards">
                {weatherData.map((day, index) => (
                    <div key={index} className="weather-card">
                        <h4>{new Date(day.dt_txt).toLocaleDateString()}</h4>
                        <p>{day.weather[0].description}</p>
                        <p>Temp: {day.main.temp}°F</p>
                        <p>Humidity: {day.main.humidity}%</p>
                        <p>Wind: {day.wind.speed} mph</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Weather;