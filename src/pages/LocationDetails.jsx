import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import './LocationDetails.css';

const GEOAPIFY_API_KEY = '2559c6f9447542b58b3023489b3e1f9f';

function LocationDetails() {
  const [searchInput, setSearchInput] = useState('');
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setError(null);
    setLoading(true);

    try {
      const res = await fetch(
        `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
          searchInput
        )}&apiKey=${GEOAPIFY_API_KEY}`
      );
      const data = await res.json();

      if (!data.features.length) {
        setError('No location found.');
        return;
      }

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

      <form onSubmit={handleSearch} className="location-search-form">
        <input
          type="text"
          placeholder="Enter a place..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      {loading && <p>Loading location data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {location && (
        <div className="location-info">
          <h3>{location.name}</h3>
          <p><strong>Country:</strong> {location.country}</p>
          <p><strong>Latitude:</strong> {location.lat}</p>
          <p><strong>Longitude:</strong> {location.lon}</p>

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

      {!location && (
        <div className="location-map">
          <MapContainer
            center={[45.5152, -122.6784]} // Portland, OR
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
