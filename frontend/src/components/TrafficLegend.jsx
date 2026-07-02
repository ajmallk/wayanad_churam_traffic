import React from 'react';
import './TrafficLegend.css';

/**
 * TrafficLegend Component
 * 
 * Floating glassmorphic panel overlaid on the map section.
 * Shows color-coded traffic legend matching Google Maps traffic layer colors.
 * Each color has a subtle animated pulse dot.
 */

/* Traffic level definitions matching Google Maps colors */
const TRAFFIC_LEVELS = [
  { id: 'free',       color: '#22c55e', label: 'Free Flow',   description: 'No delays' },
  { id: 'moderate',   color: '#eab308', label: 'Moderate',    description: 'Slight delays' },
  { id: 'slow',       color: '#f97316', label: 'Slow',        description: 'Reduced speed' },
  { id: 'heavy',      color: '#ef4444', label: 'Heavy',       description: 'Significant delays' },
  { id: 'standstill', color: '#991b1b', label: 'Standstill',  description: 'Near-zero movement' },
];

const TrafficLegend = () => {
  return (
    <div className="traffic-legend glass-card" id="traffic-legend">
      <h3 className="traffic-legend__title">
        {/* Traffic signal icon */}
        <svg className="traffic-legend__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="12" cy="7" r="2" fill="currentColor" opacity="0.4"/>
          <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.6"/>
          <circle cx="12" cy="17" r="2" fill="currentColor"/>
        </svg>
        Traffic Legend
      </h3>

      <ul className="traffic-legend__list">
        {TRAFFIC_LEVELS.map((level) => (
          <li className="traffic-legend__item" key={level.id}>
            <span
              className="traffic-legend__dot"
              style={{ '--dot-color': level.color }}
            >
              <span className="traffic-legend__dot-pulse"></span>
            </span>
            <div className="traffic-legend__label-group">
              <span className="traffic-legend__label">{level.label}</span>
              <span className="traffic-legend__desc">{level.description}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrafficLegend;
