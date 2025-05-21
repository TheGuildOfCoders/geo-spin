// src/pages/SearchHubPage.jsx
import React from "react";
import { useParams, Link, Routes, Route, useLocation } from "react-router-dom";
import WeatherPage from "./WeatherPage";
import AttractionsPage from "./AttractionsPage";
import FactsPage from "./FactsPage";
import SearchResultsPage from "./SearchResultsPage"; // Reused for location info
import './SearchHubPage.css';

const SearchHubPage = () => {
    const { searchTerm } = useParams();
    const location = useLocation();

    return (
        <div className="search-hub-page">
            <h1>Results for "{searchTerm}"</h1>

            <nav className="search-nav">
                <Link to={`/search/${searchTerm}/weather`}>Weather</Link>
                <Link to={`/search/${searchTerm}/attractions`}>Attractions</Link>
                <Link to={`/search/${searchTerm}/facts`}>Facts</Link>
                <Link to={`/search/${searchTerm}/info`}>Location Info</Link>
            </nav>

            <Routes>
                <Route path="weather" element={<WeatherPage searchTerm={searchTerm} />} />
                <Route path="attractions" element={<AttractionsPage searchTerm={searchTerm} />} />
                <Route path="facts" element={<FactsPage searchTerm={searchTerm} />} />
                <Route path="info" element={<SearchResultsPage searchTerm={searchTerm} />} />
            </Routes>
        </div>
    );
};

export default SearchHubPage;

