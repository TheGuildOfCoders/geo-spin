import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Sidebar.css';

const Sidebar = () => {
    const [searchTerm, setSearchTerm] = useState(""); // 🟡 State to hold user's search input
    const navigate = useNavigate(); // 🟡 React Router hook for programmatic navigation

    const handleSearch = (e) => {
        e.preventDefault(); // 🔵 Prevents default form submission behavior
        if (searchTerm.trim()) {
            // 🔵 Navigate to a dynamic weather route using the search term
            navigate(`/search/${searchTerm}/weather`);
            setSearchTerm(""); // 🔵 Clear the input after submitting
        }
    };

    return (
        <div className="sidebar"> {/* 🟣 Main sidebar container */}
            
            {/* 🔵 Search form at the top of the sidebar */}
            <form onSubmit={handleSearch} className="sidebar-search-form">
                <input 
                    type="text" 
                    placeholder="Search for a place..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} // 🟡 Updates search term in state
                />
                <button type="submit">🔍</button> {/* 🔵 Submit search query */}
            </form>

            {/* 🔵 Navigation links handled by React Router's <Link> */}
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/location/:id">Locations</Link> {/* ⚠️ This is a placeholder route and won’t work without an actual id */}
            <Link to="/weather">Weather</Link>
            <Link to="/attractions">Attractions</Link>
            <Link to="/facts">Facts</Link>

            {/* 🟢 Footer with a quote and helpful external links */}
            <div className="sidebar-footer">
                <p className="sidebar-quote">
                    “To travel is to discover that everyone is wrong about other countries.”
                    <br />– Aldous Huxley
                </p>

                <div className="sidebar-icons">
                    {/* 🔵 External links open in a new tab with safe rel attributes */}
                    <a href="https://github.com/TheGuildOfCoders/geo-spin" target="_blank" rel="noopener noreferrer">🐙 GitHub</a>
                    <a href="https://www.amazon.com/amz-books/discover?node=27&navStore=books&ie=UTF8" target="_blank" rel="noopener noreferrer">📚 Travel Books</a>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
