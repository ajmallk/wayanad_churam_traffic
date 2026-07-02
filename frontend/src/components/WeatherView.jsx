import React from 'react';
import './WeatherView.css';

const WeatherView = () => {
  return (
    <div className="weather-view">
      {/* Top Weather Stats */}
      <div className="weather-stats-grid">
        <div className="dashboard-card weather-card">
          <div className="weather-card__header">
            <div>
              <div className="font-mono text-green" style={{fontSize: '0.65rem'}}>SUMMIT ALTITUDE</div>
              <h2 className="weather-card__location">Lakkidi</h2>
            </div>
            <div className="weather-card__temp-container">
              <div className="weather-card__temp">19°C</div>
              <div className="weather-card__condition">
                Mist / Fog
              </div>
            </div>
          </div>
          <div className="weather-card__details">
            <div>
              <div className="weather-card__label">Visibility</div>
              <div className="weather-card__val text-green">450m</div>
            </div>
            <div>
              <div className="weather-card__label">Wind</div>
              <div className="weather-card__val text-green">12km/h</div>
            </div>
            <div>
              <div className="weather-card__label">Humidity</div>
              <div className="weather-card__val text-green">92%</div>
            </div>
          </div>
        </div>

        <div className="dashboard-card weather-card">
          <div className="weather-card__header">
            <div>
              <div className="font-mono text-green" style={{fontSize: '0.65rem'}}>VALLEY ENTRY</div>
              <h2 className="weather-card__location">Adivaram</h2>
            </div>
            <div className="weather-card__temp-container text-right">
              <div className="weather-card__temp">26°C</div>
              <div className="weather-card__condition">
                Partly Cloudy
              </div>
            </div>
          </div>
          <div className="weather-card__details">
            <div>
              <div className="weather-card__label">Visibility</div>
              <div className="weather-card__val text-green">5km+</div>
            </div>
            <div>
              <div className="weather-card__label">Wind</div>
              <div className="weather-card__val text-green">4km/h</div>
            </div>
            <div>
              <div className="weather-card__label">Humidity</div>
              <div className="weather-card__val text-green">68%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Visibility Forecast */}
      <div className="dashboard-card forecast-section">
        <h3 className="section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          3-Hour Visibility Forecast
        </h3>
        <div className="forecast-timeline">
          <div className="forecast-item dashboard-card">
            <div className="font-mono text-muted text-center" style={{fontSize:'0.75rem', marginBottom:'0.5rem'}}>13:00</div>
            <div className="progress-bar progress-bar--green"></div>
            <div className="font-mono text-green text-center" style={{fontSize:'0.75rem', marginTop:'0.5rem'}}>800m</div>
          </div>
          <div className="forecast-item dashboard-card forecast-item--active">
            <div className="active-badge font-mono">NEXT</div>
            <div className="font-mono text-muted text-center" style={{fontSize:'0.75rem', marginBottom:'0.5rem'}}>14:00</div>
            <div className="progress-bar progress-bar--red"></div>
            <div className="font-mono text-red text-center" style={{fontSize:'0.75rem', marginTop:'0.5rem'}}>200m (Heavy Fog)</div>
          </div>
          <div className="forecast-item dashboard-card">
            <div className="font-mono text-muted text-center" style={{fontSize:'0.75rem', marginBottom:'0.5rem'}}>15:00</div>
            <div className="progress-bar progress-bar--salmon"></div>
            <div className="font-mono text-salmon text-center" style={{fontSize:'0.75rem', marginTop:'0.5rem', color: '#f5a6a6'}}>350m</div>
          </div>
        </div>
      </div>

      {/* Active Road Alerts */}
      <div className="alerts-section">
        <div className="section-header">
          <h3 className="section-title text-red">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="12" y1="9" x2="12" y2="13" strokeLinecap="round"/>
              <line x1="12" y1="17" x2="12.01" y2="17" strokeLinecap="round"/>
            </svg>
            Active Road Alerts
          </h3>
          <div className="alert-count-badge font-mono">2 Critical</div>
        </div>

        <div className="alert-list">
          <div className="dashboard-card alert-card alert-card--critical">
            <div className="alert-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="7" r="4"/>
                <path d="M12 11v10"/>
                <path d="M8 21h8"/>
              </svg>
            </div>
            <div className="alert-content">
              <div className="alert-card-header">
                <h4>Tree Fall at 4th Hairpin</h4>
                <span className="font-mono text-muted" style={{fontSize:'0.7rem'}}>12 mins ago</span>
              </div>
              <p>Large branch obstructing one lane. Traffic moving slowly. Clearance team dispatched.</p>
              <div className="alert-tags font-mono">
                <span>Location: 4th Bend</span>
                <span>Status: Clearing</span>
              </div>
            </div>
          </div>

          <div className="dashboard-card alert-card alert-card--warning">
            <div className="alert-icon alert-icon--green">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
              </svg>
            </div>
            <div className="alert-content">
              <div className="alert-card-header">
                <h4>Pothole Repairs</h4>
                <span className="font-mono text-muted" style={{fontSize:'0.7rem'}}>1 hour ago</span>
              </div>
              <p>Ongoing maintenance between 7th and 8th hairpin. Minimal delays expected.</p>
              <div className="alert-tags font-mono">
                <span>Location: 7th-8th Bend</span>
                <span>Status: In Progress</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ghat Driving Tips */}
      <div className="tips-section">
        <h3 className="section-title">Ghat Driving Tips</h3>
        <div className="tips-grid">
          <div className="dashboard-card tip-card">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green tip-icon">
              <path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2v1"/><path d="M12 7v5"/><path d="M12 17v1"/>
              <path d="M5.636 5.636l.707.707"/><path d="M18.364 18.364l.707.707"/>
              <path d="M5.636 18.364l.707-.707"/><path d="M18.364 5.636l.707-.707"/>
            </svg>
            <span className="font-mono text-green">Use Low Beam in Fog</span>
          </div>
          <div className="dashboard-card tip-card">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green tip-icon">
              <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>
            </svg>
            <span className="font-mono text-green">Keep Double Distance</span>
          </div>
          <div className="dashboard-card tip-card">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green tip-icon">
              <path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
            <span className="font-mono text-green">Horn at Blind Curves</span>
          </div>
          <div className="dashboard-card tip-card">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green tip-icon">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
            <span className="font-mono text-green">Maintain Low Gear</span>
          </div>
        </div>
      </div>
      
      {/* Footer Banner */}
      <div className="footer-banner">
        <div className="footer-banner__dot"></div>
        <div className="footer-banner__text font-mono text-green">LIVE MOUNTAIN CONDITION MONITOR</div>
      </div>
    </div>
  );
};

export default WeatherView;
