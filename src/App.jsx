// App.jsx

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// 🧭 Page components
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LocationDetails from './pages/LocationDetails';
import WeatherPage from './pages/WeatherPage';
import AttractionsPage from './pages/AttractionsPage';
import FactsPage from './pages/FactsPage';
import SearchResultsPage from './pages/SearchResultsPage';
import SearchHubPage from './pages/SearchHubPage';

// 🧱 UI layout components
import Sidebar from './components/Sidebar';
import { Footer } from './components/Footer';
import Header from './components/Header';

// 🎨 Styles
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'; // 🧩 Bootstrap UI components
import '@fortawesome/fontawesome-free/css/all.min.css'; // 🎵 FontAwesome icons
import 'leaflet/dist/leaflet.css'; // 🗺 Leaflet map styles


function App() {
  // 📌 Global state for all available locations
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    // 🌍 Fetch location data from the backend API when app mounts
    fetch('http://localhost:3001/api/locations')
      .then((response) => response.json())
      .then((data) => setLocations(data))
      .catch((error) => console.error('Error fetching location data:', error));
  }, []);

  return (
    <Router>
      <div className="app-container">
        {/* 📍 Header at the top of all pages */}
        <Header />

        {/* 🧭 Main layout container: Sidebar + Main Content */}
        <div className="main-wrapper">
          <Sidebar />

          {/* 📄 Page content changes based on the route */}
          <div className="main-content">
            <Routes>
              {/* 🔍 Search results hub with sub-routing */}
              <Route path="/search/:searchTerm/*" element={<SearchHubPage />} />
              
              {/* 🏠 Home page displays a list of locations */}
              <Route path="/" element={<HomePage locations={locations} />} />

              {/* 📖 Static page */}
              <Route path="/about" element={<AboutPage />} />

              {/* 📌 Dynamic location detail page */}
              <Route path="/location/:id" element={<LocationDetails locations={locations} />} />

              {/* 🌦 Standalone weather display */}
              <Route path="/weather" element={<WeatherPage />} />

              {/* 🎡 Popular attractions */}
              <Route path="/attractions" element={<AttractionsPage />} />

              {/* 🧠 Fun facts */}
              <Route path="/facts" element={<FactsPage />} />

              {/* 📚 Generic info display (unused? fallback route?) */}
              <Route path="/info" element={<SearchResultsPage />} />
            </Routes>
          </div>
        </div>

        {/* 🦶 Footer always at the bottom of the app */}
        <Footer />
      </div>
    </Router>
  );
}

export default App; // 🚀 Makes this root component available for use in main.jsx
