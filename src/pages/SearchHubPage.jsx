import { useState, useEffect } from 'react';
import { fetchWeather } from '../api/weather';
import { useNavigate } from 'react-router-dom';

function SearchHubPage() {
  const [query, setQuery] = useState('');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSearch = async (locationInput) => {
    const location = typeof locationInput === 'string' ? locationInput : query;
    if (!location.trim()) return;

    try {
      setIsLoading(true);
      setError(null);
      console.log('🔍 Fetching weather for:', location);

      const data = await fetchWeather(location);
      console.log('✅ Weather API returned:', data);

      setCurrentWeather(data.current);
      setForecast(data.forecast?.slice(0, 5) || []);
    } catch (err) {
      console.error('❌ Weather fetch failed:', err.message);
      setError(err.message);
      setCurrentWeather(null);
      setForecast([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const defaultLocation = 'New York';
    setQuery(defaultLocation);
    handleSearch(defaultLocation);
  }, []);

  const handleNavClick = (type) => {
    navigate(`/search/${type}/${query}`);
  };

  return (
    <div className="search-results-container">
      <h2>Search Hub</h2>

      <nav className="search-nav" aria-label="Search result types navigation">
        {['facts', 'location', 'attractions', 'weather'].map((type) => (
          <button
  key={type}
  type="button"
  onClick={() => handleNavClick(type)}
  className="page-button"
>
  {type.charAt(0).toUpperCase() + type.slice(1)}
</button>
        ))}
      </nav>

      <form className="search-form" onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
  <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Enter location"
    aria-label="Location search input"
  />
  <button type="submit" disabled={isLoading}>
    {isLoading ? 'Searching...' : 'Search'}
  </button>
</form>


      {isLoading && (
        <p style={{ textAlign: 'center', color: '#00bfff', fontWeight: '600' }}>
          Loading weather data...
        </p>
      )}

      {error && (
        <p
          style={{
            backgroundColor: '#ff4c4c',
            color: '#fff',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center',
          }}
        >
          Error: {error}
        </p>
      )}

      {currentWeather && (
        <div className="search-result-item">
          <h3 className="search-result-title">
            Current Weather in {query}
          </h3>
          <p className="search-result-description">
            Temperature: <strong>{currentWeather.temp}°C</strong>
          </p>
          <p className="search-result-description">
            Conditions: {currentWeather.condition}
          </p>
        </div>
      )}

      {forecast.length > 0 && (
        <div style={{ marginTop: '25px' }}>
          <h4 style={{ color: '#00bfff', marginBottom: '12px' }}>5-Day Forecast</h4>
          <div
            style={{
              display: 'flex',
              gap: '15px',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {forecast.map((day, index) => (
              <div key={index} className="search-result-item" style={{ flex: '1 1 120px' }}>
                <p className="search-result-title" style={{ fontSize: '1.2em', marginBottom: '8px' }}>
                  {new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}
                </p>
                <p className="search-result-description">
                  High: <strong>{day.maxTemp}°C</strong>
                </p>
                <p className="search-result-description">
                  Low: <strong>{day.minTemp}°C</strong>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchHubPage;
