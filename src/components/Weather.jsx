// src/components/Weather.jsx
import { useState, useEffect } from 'react';
import { fetchWeather } from '../api/weather'; // Import the shared fetcher

function Weather({ location = "New York", showForecastOnly = false }) {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!location) { // Prevent fetching if location is empty
        setIsLoading(false);
        return;
      }
      try {
        setIsLoading(true);
        setError(null); // Clear previous errors
        console.log(`[Weather.jsx] Fetching weather for: ${location}`);
        const data = await fetchWeather(location); // Use the imported fetchWeather
        console.log(`[Weather.jsx] Received weather data:`, data);

        setCurrentWeather(data.current);
        setForecast(data.forecast?.slice(0, 5) || []);

      } catch (err) {
        console.error("[Weather.jsx] Error fetching weather:", err);
        setError(err.message || 'Failed to load weather data.');
        setCurrentWeather(null); // Clear data on error
        setForecast([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [location]); // Re-fetch when location prop changes

  if (isLoading) {
    return <p>Loading weather data...</p>;
  }

  if (error) {
    return <p className="error">Error: {error}</p>;
  }

  // Handle cases where no data is returned (e.g., location not found)
  if (!currentWeather && !forecast.length) {
      return <p>No weather data available for "{location}".</p>;
  }

  // ✅ Show forecast only (with real Weatherbit icons)
  if (showForecastOnly) {
    return (
      <>
        {forecast.length > 0 ? ( // Only map if forecast exists
          forecast.map((day) => (
            <div key={day.date} className="weather-card">
              <h4>{new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}</h4>
              <img
                src={`https://www.weatherbit.io/static/img/icons/${day.icon}.png`}
                alt={day.condition}
                className="weather-icon-1g"
              />
              <p>High: {day.maxTemp}°C</p>
              <p>Low: {day.minTemp}°C</p>
            </div>
          ))
        ) : (
          <p>No forecast available.</p>
        )}
      </>
    );
  }

  // 🔸 Default: show current weather
  return (
    <div className="current-weather">
      {currentWeather && ( // Only render if currentWeather exists
        <>
          <h2>Current Weather in {location}</h2> {/* Add location to current weather display */}
          <div className="weather-details">
            <p>Temperature: {currentWeather.temp}°C</p>
            <p>Conditions: {currentWeather.condition}</p>
            <img
              src={`https://www.weatherbit.io/static/img/icons/${currentWeather.icon}.png`}
              alt={currentWeather.condition}
              className="weather-icon-1g"
            />
          </div>
        </>
      )}
    </div>
  );
}

export default Weather;