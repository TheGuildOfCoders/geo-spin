// src/components/Sidebar.jsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // 📍 React Router for client-side navigation
import './Sidebar.css'; // 🎨 Imports component-specific styles

const Sidebar = () => {
    // 🧠 Local state to track user input in the search field
    const [searchTerm, setSearchTerm] = useState("");

    const navigate = useNavigate(); // 🚀 Used for programmatic navigation

    // 🔍 Handles form submission for search functionality
    const handleSearch = (e) => {
        e.preventDefault(); // 🚫 Prevents page refresh
        if (searchTerm.trim()) { // ✅ Avoid empty search
            navigate(`/search/${searchTerm}`); // 📦 Redirects to dynamic search route
            setSearchTerm(""); // 🔁 Clears input after search
        }
    };

    return (
        <div className="sidebar">
            {/* 🔎 Search Bar Form */}
            <form onSubmit={handleSearch} className="sidebar-search-form">
                <input 
                    type="text" 
                    placeholder="Search for a place..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} // 🔄 Updates searchTerm as user types
                />
                <button type="submit">🔍</button> {/* 🖱 Click to trigger search */}
            </form>

            {/* 🧭 Navigation Links */}
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/weather">Weather</Link>
            <Link to="/attractions">Attractions</Link>
            <Link to="/facts">Facts</Link>
        </div>
    );
};

export default Sidebar; // 🚪 Makes component available for import
