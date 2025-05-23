import React from 'react'; 
import GlobeComponent from '../components/Globe';  // 3D globe visualization component
import './HomePage.css'; // Styles specific to the home page, including animations

function HomePage() {
  return (
    // 🏠 Main container for the homepage content
    <div className="home-container">
      
      {/* 
        ✨ Animated heading welcoming users to the app.
        Animation is controlled via CSS class "animated-heading" in HomePage.css 
      */}
      <h1 className="animated-heading">Welcome to GeoSpin</h1>
      
      {/* 
        🌍 Embeds an interactive globe component,
        likely rendering countries, locations, or other geography-related visuals 
      */}
      <GlobeComponent />
    </div>
  );
}

export default HomePage;
