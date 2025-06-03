import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import './LocationDetails.css';

const GEOAPIFY_API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;
const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

function LocationDetails() {
  const [searchInput, setSearchInput] = useState('');
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔍 Fetch a location-relevant image from Pexels
  const fetchLocationImage = async (city, country) => {
    const query = `${city} ${country} skyline`;
    try {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`,
        {
          headers: {
            Authorization: PEXELS_API_KEY,
          },
        }
      );
      const data = await res.json();
      return data.photos[0]?.src?.medium || null;
    } catch (err) {
      console.error('Error fetching image:', err);
      return null;
    }
  };

  // 🔍 Handle location search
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

      const imageUrl = await fetchLocationImage(info.properties.city || info.properties.name, info.properties.country);

      setLocation({
        name: info.properties.formatted,
        country: info.properties.country,
        country_code: info.properties.country_code,
        lat,
        lon,
        imageUrl,
      });
    } catch (err) {
      console.error(err);
      setError('Failed to fetch location.');
    } finally {
      setLoading(false);
    }
  };

  // 🗺️ Default fallback if no location is searched yet
  const defaultLocation = {
    name: 'Portland, Oregon',
    country: 'United States',
    country_code: 'us',
    lat: 45.5152,
    lon: -122.6784,
    imageUrl: 'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&h=400',
  };

  const displayLocation = location || defaultLocation;

  return (
    <div className="location-details-page">
      <h2>Search for a Location</h2>
      <form onSubmit={handleSearch} className="location-search-form">
  <input
    type="text"
    placeholder="Enter a place..."
    value={searchInput}
    onChange={(e) => setSearchInput(e.target.value)}
    className="search-input"
  />
  <button type="submit" className="search-button">🔍 Search</button>
</form>


      {loading && <p>Loading location data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="location-content">
        <div className="location-visuals">
          {displayLocation.imageUrl && (
            <img
              className="location-photo"
              src={displayLocation.imageUrl}
              alt={`Scenery of ${displayLocation.name}`}
            />
          )}
          <img
            src={`https://flagcdn.com/w320/${displayLocation.country_code}.png`}
            alt={`${displayLocation.country} flag`}
            className="country-flag"
          />
        </div>

        <div className="location-map-container">
          <div className="location-info">
            <h3>{displayLocation.name}</h3>
            <p><strong>Country:</strong> {displayLocation.country}</p>
            <p><strong>Latitude:</strong> {displayLocation.lat}</p>
            <p><strong>Longitude:</strong> {displayLocation.lon}</p>
          </div>

          <div className="location-map">
            <MapContainer
              center={[displayLocation.lat, displayLocation.lon]}
              zoom={11}
              style={{ height: '500px', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              />
              <Marker position={[displayLocation.lat, displayLocation.lon]}>
                <Popup>{displayLocation.name}</Popup>
              </Marker>

              {/* 📍 Update the map view dynamically when location changes */}
              <MapUpdater lat={displayLocation.lat} lon={displayLocation.lon} />
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LocationDetails;

// 📍 Child component that updates the map center when props change
function MapUpdater({ lat, lon }) {
  const map = useMap();

  React.useEffect(() => {
    map.setView([lat, lon], 11); // update center and zoom
  }, [lat, lon, map]);

  return null;
}
