import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import './LocationDetails.css';

// Geoapify API key for geocoding service — replace with your own if needed
const GEOAPIFY_API_KEY = '2559c6f9447542b58b3023489b3e1f9f';

function LocationDetails() {
  // State for search input text box
  const [searchInput, setSearchInput] = useState('');
  // Location object to hold fetched location info (name, country, lat, lon)
  const [location, setLocation] = useState(null);
  // Error message state to display errors to user
  const [error, setError] = useState(null);
  // Loading state while fetching location data
  const [loading, setLoading] = useState(false);

  // Handler function for form submit — fetches location data from Geoapify
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;  // Ignore empty input

    setError(null);   // Clear previous errors
    setLoading(true); // Show loading indicator

    try {
      // Fetch geocoding results from Geoapify API
      const res = await fetch(
        `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
          searchInput
        )}&apiKey=${GEOAPIFY_API_KEY}`
      );
      const data = await res.json();

      // If no results, set error and return
      if (!data.features.length) {
        setError('No location found.');
        return;
      }

      // Extract location info from first result
      const info = data.features[0];
      const { lat, lon } = info.properties;
      setLocation({
        name: info.properties.formatted,
        country: info.properties.country,
        lat,
        lon,
      });
    } catch (err) {
      console.error(err);
      setError('Failed to fetch location.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="location-details-page">
      <h2>Search for a Location</h2>

      {/* Search form for entering a location name */}
      <form onSubmit={handleSearch} className="location-search-form">
        <input
          type="text"
          placeholder="Enter a place..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      {/* Display loading text while fetching */}
      {loading && <p>Loading location data...</p>}
      {/* Show error message if fetch fails */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Display location info and map if location is set */}
      {location && (
        <div className="location-info">
          <h3>{location.name}</h3>
          <p><strong>Country:</strong> {location.country}</p>
          <p><strong>Latitude:</strong> {location.lat}</p>
          <p><strong>Longitude:</strong> {location.lon}</p>

          {/* Leaflet map centered on searched location */}
          <div className="location-map">
            <MapContainer
              center={[location.lat, location.lon]}
              zoom={11}
              style={{ height: '500px', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              />
              <Marker position={[location.lat, location.lon]}>
                <Popup>{location.name}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      )}

      {/* Default map shown when no location has been searched yet */}
      {!location && (
        <div className="location-map">
          <MapContainer
            center={[45.5152, -122.6784]} // Default to Portland, OR
            zoom={11}
            style={{ height: '500px', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            />
            <Marker position={[45.5152, -122.6784]}>
              <Popup>Portland, Oregon</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}
    </div>
  );
}

export default LocationDetails;
