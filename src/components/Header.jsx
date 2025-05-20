import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo-section">
        <img src="/gs-logo.png" alt="GeoSpin Logo" className="logo" />
      </div>
      <h1 className="tagline">Explore your world!</h1>
    </header>
  );
}

export default Header;
