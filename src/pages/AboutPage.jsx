import React from 'react';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-container">
      <h1>About GeoSpin</h1>
      <div className="images-row">
        <img
          src="/hacker-Ghost.png"
          alt="Developer Profile"
          className="about-image profile-pic"
        />
        <img
          src="/guild-logo.png"
          alt="GitHub Organization Logo"
          className="about-image org-logo"
        />
        <img
          src="/gs-logo.png"
          alt="GeoSpin Logo"
          className="about-image geo-logo"
        />
      </div>
      <p className="about-text">
        GeoSpin is an innovative platform designed to provide users with detailed and accurate
        geographic and weather information to enhance travel planning, research, and local
        exploration. By combining powerful location services and weather forecasting APIs,
        GeoSpin aims to be your go-to resource for making informed decisions based on real-time data.
        Whether you’re a developer, traveler, or enthusiast, GeoSpin is built to serve your needs with
        speed, accuracy, and an intuitive user experience.
      </p>
    </div>
  );
}

export default AboutPage;
