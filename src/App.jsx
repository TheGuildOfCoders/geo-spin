// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LocationDetails from './pages/LocationDetails';
import WeatherPage from './pages/WeatherPage';
import AttractionsPage from './pages/AttractionsPage';
import FactsPage from './pages/FactsPage';
import Sidebar from './components/Sidebar';
import { Footer } from './components/Footer';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Badge from "react-bootstrap/Badge";
import SearchResultsPage from './pages/SearchResultsPage';
import Header from './components/Header';
import '@fortawesome/fontawesome-free/css/all.min.css';
import SearchHubPage from './pages/SearchHubPage';
import 'leaflet/dist/leaflet.css';

function App() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    // Fetch locations data from backend
    fetch('http://localhost:3001/api/locations')
      .then((response) => response.json())
      .then((data) => setLocations(data))
      .catch((error) => console.error('Error fetching location data:', error));
  }, []);

  return (
    <Router>
      <div className="app-container">
        {/* Header sits at the top across all pages */}
        <Header />

        {/* Wrapper for sidebar and main content */}
        <div className="main-wrapper">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/search/:searchTerm/*" element={<SearchHubPage />} />
              <Route path="/" element={<HomePage locations={locations} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/location/:id" element={<LocationDetails locations={locations} />} />
              <Route path="/weather" element={<WeatherPage />} />
              <Route path="/attractions" element={<AttractionsPage />} />
              <Route path="/facts" element={<FactsPage />} />
              <Route path="/info" element={<SearchResultsPage />} />
            </Routes>
          </div>
        </div>

        {/* Footer is outside the main wrapper to avoid layout issues */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
