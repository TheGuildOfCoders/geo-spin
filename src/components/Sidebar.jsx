import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Sidebar.css';

const Sidebar = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search/${searchTerm}/weather`);
            setSearchTerm("");
        }
    };

    return (
        <div className="sidebar">
            {/* ✅ This puts the search bar at the top */}
            <form onSubmit={handleSearch} className="sidebar-search-form">
                <input 
                    type="text" 
                    placeholder="Search for a place..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} 
                />
                <button type="submit">🔍</button>
            </form>

            {/* ✅ Use <Link> for routing */}
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/location/:id">Locations</Link>
            <Link to="/weather">Weather</Link>
            <Link to="/attractions">Attractions</Link>
            <Link to="/facts">Facts</Link>
        </div>
    );
};

export default Sidebar;
