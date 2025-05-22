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
            <div className="sidebar-footer">
    <p className="sidebar-quote">
        “To travel is to discover that everyone is wrong about other countries.”
        <br />– Aldous Huxley
    </p>
    <div className="sidebar-icons">
        <a href="https://github.com/TheGuildOfCoders/geo-spin" target="_blank" rel="noopener noreferrer">🐙 GitHub</a>
        <a href="https://www.amazon.com/amz-books/discover?node=27&navStore=books&ie=UTF8" target="_blank" rel="noopener noreferrer">📚 Travel Books</a>
    </div>
</div>

        </div>
    );
};

export default Sidebar;
