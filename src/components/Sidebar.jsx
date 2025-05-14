import React from 'react';
import './Sidebar.css';  // Import Sidebar styles

const Sidebar = () => {
    return (
        <div className="sidebar">
            {/* Add your sidebar content here */}
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/location/:id">Locations</a>
            <a href="/weather">Weather</a>
            <a href="/attractions">Attractions</a>
            <a href="/facts">Facts</a>
        </div>
    );
}

export default Sidebar;