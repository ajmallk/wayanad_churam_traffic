import React, { useState, useEffect } from 'react';
import './Header.css';

/**
 * Header Component — Premium Glassmorphic Navbar
 * 
 * Features:
 * - Fixed glassmorphic navbar with backdrop blur
 * - Left: Road icon + branding
 * - Center: Animated live pulse indicator
 * - Right: Auto-updating current date/time
 * - Scroll-aware: gains more opacity as user scrolls
 */
const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [scrolled, setScrolled] = useState(false);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Track scroll for navbar opacity change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Format time as HH:MM:SS AM/PM
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  // Format date as "Thu, 26 Jun 2026"
  const formatDate = (date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`} id="site-header">
      {/* Left: Branding */}
      <div className="header__brand">
        {/* Mountain/road SVG icon */}
        <svg className="header__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 20L8 10L12 16L16 8L20 20H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <circle cx="18" cy="5" r="2" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        <div className="header__brand-text">
          <h1 className="header__title">Wayanad Ghat Road</h1>
          <span className="header__subtitle">Thamarassery Churam</span>
        </div>
      </div>

      {/* Center: Live Indicator */}
      <div className="header__live" id="live-indicator">
        <span className="header__live-dot">
          <span className="header__live-ring"></span>
        </span>
        <span className="header__live-text">LIVE</span>
      </div>

      {/* Right: Date & Time */}
      <div className="header__datetime" id="datetime-display">
        <span className="header__time">{formatTime(currentTime)}</span>
        <span className="header__date">{formatDate(currentTime)}</span>
      </div>
    </header>
  );
};

export default Header;
