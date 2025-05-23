// src/pages/SearchHubPage.jsx
import React from "react";
import { useParams, Link, Routes, Route, useLocation } from "react-router-dom";
import WeatherPage from "./WeatherPage";
import AttractionsPage from "./AttractionsPage";
import FactsPage from "./FactsPage";
import SearchResultsPage from "./SearchResultsPage"; // Used for location info display
import './SearchHubPage.css';

const SearchHubPage = () => {
    // Get the search term from the URL parameters
    const { searchTerm } = useParams();
    // useLocation provides access to the current location object (useful if needed)
    const location = useLocation();

    return (
        <div className="search-hub-page">
            {/* Display the search term in the heading */}
            <h1>Results for "{searchTerm}"</h1>

            {/* Navigation links to switch between subpages */}
            <nav className="search-nav">
                {/* Links use the current searchTerm to build the URLs */}
                <Link to={`/search/${searchTerm}/weather`}>Weather</Link>
                <Link to={`/search/${searchTerm}/attractions`}>Attractions</Link>
                <Link to={`/search/${searchTerm}/facts`}>Facts</Link>
                <Link to={`/search/${searchTerm}/info`}>Location Info</Link>
            </nav>

            {/* Nested Routes to render different components based on URL */}
            <Routes>
                {/* Route for weather info, passing searchTerm as prop */}
                <Route path="weather" element={<WeatherPage searchTerm={searchTerm} />} />
                {/* Route for attractions info */}
                <Route path="attractions" element={<AttractionsPage searchTerm={searchTerm} />} />
                {/* Route for facts info */}
                <Route path="facts" element={<FactsPage searchTerm={searchTerm} />} />
                {/* Route for general location info */}
                <Route path="info" element={<SearchResultsPage searchTerm={searchTerm} />} />
            </Routes>
        </div>
    );
};

export default SearchHubPage;
