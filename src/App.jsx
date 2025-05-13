import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LocationDetails from './pages/LocationDetails';
import WeatherPage from './pages/WeatherPage';
import AttractionsPage from './pages/AttractionsPage';
import FactsPage from './pages/FactsPage';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
    const [locations, setLocations] = useState([]);

    useEffect(() => {
        // Fetch location data from the backend API
        fetch('http://localhost:3001/api/locations')
            .then((response) => response.json())
            .then((data) => {
                // Process the data and set it to state
                setLocations(data);
            })
            .catch((error) => {
                console.error('Error fetching location data:', error);
            });
    }, []);

    return (
        <Router>
            <div>
                <Sidebar />
                <div style={{ marginLeft: '250px', padding: '20px' }}>
                    <Routes>
                        <Route
                            path="/"
                            element={<HomePage locations={locations} />}
                        />
                        <Route path="/about" element={<AboutPage />} />
                        <Route
                            path="/location/:id"
                            element={<LocationDetails locations={locations} />}
                        />
                        <Route path="/weather" element={<WeatherPage />} />
                        <Route path="/attractions" element={<AttractionsPage />} />
                        <Route path="/facts" element={<FactsPage />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;
