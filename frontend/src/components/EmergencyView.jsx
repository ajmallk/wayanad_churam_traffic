import React from 'react';
import MapComponent from './MapComponent';
import './EmergencyView.css';

const EmergencyView = ({ locationData }) => {
  return (
    <div className="emergency-view">
      
      {/* Top SOS Section */}
      <div className="sos-section">
        <div className="sos-btn-wrapper">
          <div className="sos-pulse sos-pulse--1"></div>
          <div className="sos-pulse sos-pulse--2"></div>
          <button className="sos-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <path d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
              <path d="M7 6c1.33-1.33 3.67-2.67 5-2.67s3.67 1.33 5 2.67"/>
              <path d="M9.5 8.5c.66-.66 1.83-1.33 2.5-1.33s1.83.66 2.5 1.33"/>
            </svg>
            <span className="font-mono" style={{fontWeight: 700, fontSize: '1rem', marginTop: '0.25rem'}}>SOS</span>
          </button>
        </div>
        <h2 className="sos-title">Emergency Assistance</h2>
        <p className="sos-desc">Tap the SOS button to instantly notify local rescue teams and share your current coordinates.</p>
      </div>

      {/* Share Live Location */}
      <div className="dashboard-card share-location-card">
        <div className="share-icon-wrapper">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </div>
        <div className="share-content">
          <h4>Share Live Location</h4>
          <span className="font-mono text-muted" style={{fontSize: '0.7rem'}}>Active for the next 60 minutes</span>
        </div>
        <button className="activate-btn font-mono">ACTIVATE</button>
      </div>

      {/* Emergency Contacts */}
      <div className="contacts-grid">
        <div className="dashboard-card contact-card">
          <div className="contact-icon contact-icon--green">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <path d="M14 2v6h6"/>
              <path d="M16 13H8"/>
              <path d="M16 17H8"/>
              <path d="M10 9H8"/>
            </svg>
          </div>
          <h4 className="contact-name">Churam Rescue</h4>
          <span className="contact-number font-mono text-green">Dial 101-C</span>
        </div>
        
        <div className="dashboard-card contact-card">
          <div className="contact-icon contact-icon--green">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <h4 className="contact-name">Police</h4>
          <span className="contact-number font-mono text-green">Dial 100</span>
        </div>

        <div className="dashboard-card contact-card">
          <div className="contact-icon contact-icon--salmon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="15" rx="2" ry="2"/>
              <path d="M12 2v5"/>
              <path d="M9 7h6"/>
              <path d="M9 12h6"/>
              <path d="M12 15v-6"/>
            </svg>
          </div>
          <h4 className="contact-name">Ambulance</h4>
          <span className="contact-number font-mono text-salmon">Dial 102</span>
        </div>

        <div className="dashboard-card contact-card">
          <div className="contact-icon contact-icon--orange">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 17H2c0-5.52 4.48-10 10-10v5h5v-5h3l2 5v5z"/>
              <circle cx="6" cy="17" r="2"/>
              <circle cx="18" cy="17" r="2"/>
            </svg>
          </div>
          <h4 className="contact-name">Fire Force</h4>
          <span className="contact-number font-mono" style={{color: '#ed8936'}}>Dial 101</span>
        </div>
      </div>

      {/* Nearby Facilities */}
      <div className="facilities-section">
        <div className="section-header">
          <h3 className="section-title">Nearby Facilities</h3>
          <a href="#" className="view-map-link font-mono text-green" style={{textDecoration:'underline'}}>VIEW MAP</a>
        </div>
        <div className="facilities-grid">
          <div className="dashboard-card facility-card">
            <div className="facility-img">
               <div className="facility-placeholder" style={{backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.2))'}}></div>
            </div>
            <div className="facility-content">
              <div className="facility-header">
                <h4>Lakkidi Health Center</h4>
                <span className="font-mono text-green" style={{fontSize: '0.7rem'}}>2.4 KM</span>
              </div>
              <p className="text-muted" style={{fontSize: '0.75rem', marginBottom: '0.5rem'}}>24/7 Trauma Care & Oxygen</p>
              <div className="facility-tags font-mono">
                <span>OXYGEN READY</span>
                <span>TRAUMA II</span>
              </div>
            </div>
          </div>
          
          <div className="dashboard-card facility-card">
            <div className="facility-img">
               <div className="facility-placeholder" style={{backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.2))'}}></div>
            </div>
            <div className="facility-content">
              <div className="facility-header">
                <h4>Vythiri Fuel Stop</h4>
                <span className="font-mono text-green" style={{fontSize: '0.7rem'}}>5.1 KM</span>
              </div>
              <p className="text-muted" style={{fontSize: '0.75rem', marginBottom: '0.5rem'}}>Petrol, Diesel & EV Charging</p>
              <div className="facility-tags font-mono">
                <span>OPEN NOW</span>
                <span>EV READY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Current Location (Map) */}
      <div className="current-location-section">
        <h3 className="section-title">Current Location</h3>
        <div className="dashboard-card location-map-card">
          <div className="location-map-container">
            <MapComponent locationData={locationData} />
            <div className="location-overlay">
              <div className="location-coords font-mono">
                <span className="location-coords__dot"></span>
                Latitude: {locationData ? locationData.lat.toFixed(2) : '11.53'} | Longitude: {locationData ? locationData.lng.toFixed(2) : '76.02'}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default EmergencyView;
