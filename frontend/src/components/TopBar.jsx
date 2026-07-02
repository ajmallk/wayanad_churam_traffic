import React from 'react';
import './TopBar.css';

const TopBar = () => {
  return (
    <header className="top-bar">
      <div className="top-bar__brand">
        {/* Mountain Icon matching image */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 20L10 8L14 14L20 2H22V22H2V20H4Z" fill="currentColor"/>
          <path d="M4 20L10 8L14 14L20 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="top-bar__title">CHURAM LIVE</span>
      </div>
      <div className="top-bar__icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2V6M12 18V22M6 12H2M22 12H18M19.0711 4.92893L16.2426 7.75736M7.75736 16.2426L4.92893 19.0711M19.0711 19.0711L16.2426 16.2426M7.75736 7.75736L4.92893 4.92893" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
    </header>
  );
};

export default TopBar;
