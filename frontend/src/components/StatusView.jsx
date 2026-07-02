import React, { useState } from 'react';
import MapComponent from './MapComponent';
import './StatusView.css';

const initialHairpinBends = [
  { id: '01', status: 'LOW', type: 'good' },
  { id: '02', status: 'LOW', type: 'good' },
  { id: '03', status: 'MED', type: 'warn' },
  { id: '04', status: 'LOW', type: 'good' },
  { id: '05', status: 'LOW', type: 'good' },
  { id: '06', status: 'MED', type: 'warn' },
  { id: '07', status: 'LOW', type: 'good' },
  { id: '08', status: 'LOW', type: 'good' },
  { id: '09', status: 'MED', type: 'warn' },
];

const difficultSections = [
  { startId: 3, endId: 4, name: 'Steep Incline' },
  { startId: 6, endId: 7, name: 'Narrow Pass' }
];

const StatusView = ({ locationData, setActiveTab }) => {
  const [isSimulatingBlockage, setIsSimulatingBlockage] = useState(false);

  const bendsData = initialHairpinBends.map((bend) => {
    if (isSimulatingBlockage && bend.id === '04') {
      return { ...bend, status: 'BLOCKED', type: 'danger' };
    }
    return bend;
  });

  const blockedBends = bendsData.filter(b => b.status === 'BLOCKED').map(b => parseInt(b.id, 10));

  const handleEmergencyClick = () => {
    alert('PRIORITY ALERT: Triggering emergency protocols...');
    if (setActiveTab) setActiveTab('alerts');
  };

  const toggleSimulation = () => {
    setIsSimulatingBlockage(!isSimulatingBlockage);
  };
  return (
    <div className="status-view">
      {/* Top Split Section */}
      <div className="status-hero">
        
        {/* Left Panel: Current Status */}
        <div className="dashboard-card status-panel">
          <div className="status-panel__badge">
            <span className="live-dot"></span> LIVE UPDATES
          </div>
          <h2 className="status-panel__title">
            CURRENT STATUS:<br/>
            <span className="text-green">SMOOTH</span>
          </h2>
          <p className="status-panel__desc">Minimal congestion across all 9 hairpin bends.</p>
        </div>

        {/* Right Panel: Map (Replacing Camera View) */}
        <div className="dashboard-card map-panel">
          <div className="map-panel__badge">
            <span className="live-dot-red"></span> LIVE: TRAFFIC MAP
          </div>
          <div className="map-panel__container">
            <MapComponent 
              locationData={locationData} 
              blockedBends={blockedBends}
              difficultSections={difficultSections}
            />
          </div>
          <button className="expand-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            EXPAND
          </button>
        </div>
      </div>

      {/* Middle Section: Hairpin Bends & Alerts */}
      <div className="status-middle">
        
        {/* Hairpin Bends Grid */}
        <div className="hpb-section">
          <div className="hpb-header">
            <h3>Hairpin Bends</h3>
            <button className="simulate-btn" onClick={toggleSimulation}>
              {isSimulatingBlockage ? 'Clear Blockage' : 'Simulate Blockage'}
            </button>
          </div>
          <div className="hpb-grid">
            {bendsData.map((hpb) => (
              <div key={hpb.id} className={`dashboard-card hpb-card ${hpb.type === 'danger' ? 'hpb-card--blocked' : ''}`}>
                <span className="hpb-card__label font-mono">HPB {hpb.id}</span>
                <div className="hpb-card__status">
                  <span className={`hpb-card__value font-mono ${hpb.type === 'danger' ? 'text-danger' : ''}`}>{hpb.status}</span>
                  {hpb.type === 'good' ? (
                    <svg className="text-green" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 4L12 14.01l-3-3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : hpb.type === 'warn' ? (
                    <svg className="text-muted" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M23 6l-9.5 9.5-5-5L1 18" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M17 6h6v6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg className="text-danger" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round"/>
                      <line x1="12" y1="16" x2="12.01" y2="16" strokeLinecap="round"/>
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Alert */}
        <div className="weather-alert-card">
          <div className="weather-alert__header">
            <div className="weather-alert__title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="9" x2="12" y2="13" strokeLinecap="round"/>
                <line x1="12" y1="17" x2="12.01" y2="17" strokeLinecap="round"/>
              </svg>
              WEATHER ALERT
            </div>
            <div className="weather-alert__temp">21°C</div>
          </div>
          <h3 className="weather-alert__heading">Heavy Fog & Light Rain</h3>
          
          <div className="weather-alert__detail">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div>
              <div className="font-mono" style={{fontSize: '0.7rem', color: '#f5a6a6'}}>Visibility</div>
              <div style={{fontSize: '0.8rem'}}>Less than 50 meters at 7th Hairpin</div>
            </div>
          </div>
          
          <button className="weather-alert__btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="10" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="16" r="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            DRIVE CAREFULLY
          </button>
          
          <a href="#" className="weather-alert__link">VIEW FULL FORECAST</a>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="action-buttons">
        <button className="action-btn action-btn--secondary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round"/>
            <line x1="12" y1="16" x2="12.01" y2="16" strokeLinecap="round"/>
          </svg>
          Report Incident
        </button>
        <button className="action-btn action-btn--danger" onClick={handleEmergencyClick}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 22h20L12 2z" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="15" r="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Emergency
        </button>
      </div>
    </div>
  );
};

export default StatusView;
