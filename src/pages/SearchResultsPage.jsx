// src/pages/SearchResultsPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './SearchResultsPage.css';

const SearchResultsPage = () => {
    const { searchTerm } = useParams();
    const [results, setResults] = useState([]);

    useEffect(() => {
        const fetchSearchResults = async () => {
            try {
                const response = await fetch(`http://localhost:3001/api/locations/search/${searchTerm}`);
                const data = await response.json();
                setResults(data);
            } catch (error) {
                console.error("Error fetching search results:", error);
            }
        };

        fetchSearchResults();
    }, [searchTerm]);

    return (
        <div className="search-results-container">
            <h2>Search Results for "{searchTerm}"</h2>
            <ul>
                {results.map((result) => (
                    <li key={result.id}>{result.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default SearchResultsPage;
