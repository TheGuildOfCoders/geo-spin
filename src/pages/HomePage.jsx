import React from 'react'; 
import GlobeComponent from '../components/Globe';
import './HomePage.css'; // Import the new CSS

function HomePage() {
    return (
        <div className="home-container">
            <h1 className="animated-heading">Welcome to GeoSpin</h1>
            <GlobeComponent />
        </div>
    );
}

export default HomePage;
