import React from 'react';
import './HeroSection.css';

/**
 * HeroSection Component
 * 
 * Full-width hero banner for the Wayanad Ghat Road traffic monitor.
 * Features:
 * - Animated gradient mesh background
 * - Main heading with subtitle about the 9 hairpin bends
 * - Quick stats row: Elevation, Distance, Hairpin Bends
 * - Scroll-down indicator
 */

/* Quick stats data for the ghat road */
const ROAD_STATS = [
  {
    id: 'elevation',
    value: '780m',
    label: 'Peak Elevation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 20L10 8L14 14L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'distance',
    value: '12 km',
    label: 'Ghat Section',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12H6L9 3L15 21L18 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'bends',
    value: '9',
    label: 'Hairpin Bends',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 18L10 12L4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const HeroSection = () => {
  return (
    <section className="hero" id="hero-section">
      {/* Animated mesh background */}
      <div className="hero__mesh" aria-hidden="true">
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
      </div>

      <div className="hero__content">
        {/* Badge */}
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          Kerala's Most Iconic Mountain Pass
        </div>

        {/* Main Heading */}
        <h2 className="hero__heading">
          Thamarassery
          <span className="hero__heading-accent"> Churam</span>
        </h2>

        {/* Subtitle */}
        <p className="hero__subtitle">
          Navigate the legendary ghat road winding through the Western Ghats — 
          from the Adivaram foothills to the Lakkidi viewpoint, 
          through <strong>9 breathtaking hairpin bends</strong>.
        </p>

        {/* Stats Row */}
        <div className="hero__stats">
          {ROAD_STATS.map((stat) => (
            <div className="hero__stat glass-card" key={stat.id} id={`stat-${stat.id}`}>
              <div className="hero__stat-icon">{stat.icon}</div>
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll-indicator" aria-label="Scroll down to see traffic map">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel"></div>
        </div>
        <span className="hero__scroll-text">Scroll to explore</span>
      </div>
    </section>
  );
};

export default HeroSection;
