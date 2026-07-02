import React, { useEffect, useCallback } from 'react';
import { APIProvider, Map, useMap, AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';
import './MapComponent.css';

// ---------------------------------------------------------
// GOOGLE MAPS API KEY CONFIGURATION
// ---------------------------------------------------------
// The API key is loaded from the .env file:
//   VITE_GOOGLE_MAPS_API_KEY=your_key_here
//
// For production, set this as an environment variable in
// your hosting provider (Vercel, Netlify, etc.).
//
// Required APIs enabled in Google Cloud Console:
//   - Maps JavaScript API
//   - (Optional) Directions API for route polylines
// ---------------------------------------------------------

/**
 * GPS coordinates for the 9 hairpin bends along Thamarassery Churam.
 * Ordered from the foothills (Adivaram) going uphill to Lakkidi.
 * These are approximate positions along the ghat road.
 */
const HAIRPIN_BENDS = [
  { id: 1, lat: 11.4785, lng: 76.0245, elevation: '~300m', name: '1st Hairpin' },
  { id: 2, lat: 11.4810, lng: 76.0230, elevation: '~400m', name: '2nd Hairpin' },
  { id: 3, lat: 11.4835, lng: 76.0215, elevation: '~480m', name: '3rd Hairpin' },
  { id: 4, lat: 11.4860, lng: 76.0200, elevation: '~540m', name: '4th Hairpin' },
  { id: 5, lat: 11.4885, lng: 76.0185, elevation: '~600m', name: '5th Hairpin' },
  { id: 6, lat: 11.4910, lng: 76.0170, elevation: '~650m', name: '6th Hairpin' },
  { id: 7, lat: 11.4935, lng: 76.0155, elevation: '~690m', name: '7th Hairpin' },
  { id: 8, lat: 11.4960, lng: 76.0140, elevation: '~720m', name: '8th Hairpin' },
  { id: 9, lat: 11.4985, lng: 76.0128, elevation: '~750m', name: '9th Hairpin' },
];

/**
 * Key landmarks on the ghat road
 */
const LANDMARKS = [
  { id: 'adivaram', lat: 11.4750, lng: 76.0260, name: 'Adivaram', desc: 'Foothills — Ghat road begins', type: 'start' },
  { id: 'lakkidi',  lat: 11.5033, lng: 76.0110, name: 'Lakkidi Viewpoint', desc: 'Top of the ghat — Wayanad entry', type: 'end' },
];

/**
 * TrafficLayerComponent — Adds Google Maps Traffic Layer
 * Uses the useMap hook to attach the traffic layer to the map instance.
 */
const TrafficLayerComponent = () => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // Initialize Google Maps Traffic Layer for live traffic colors
    const trafficLayer = new window.google.maps.TrafficLayer();
    trafficLayer.setMap(map);

    // Cleanup on unmount
    return () => {
      trafficLayer.setMap(null);
    };
  }, [map]);

  return null;
};

/**
 * HairpinMarker — Custom styled marker for each hairpin bend
 * Renders a numbered circle with the bend number.
 */
const HairpinMarker = ({ bend, isSelected, isBlocked, onClick }) => {
  return (
    <AdvancedMarker
      position={{ lat: bend.lat, lng: bend.lng }}
      title={`${bend.name} — Elevation: ${bend.elevation}${isBlocked ? ' (BLOCKED)' : ''}`}
      onClick={() => onClick(bend.id)}
    >
      <div className={`hairpin-marker ${isSelected ? 'hairpin-marker--active' : ''} ${isBlocked ? 'hairpin-marker--blocked' : ''}`}>
        <span className="hairpin-marker__number">{bend.id}</span>
        {(isSelected || isBlocked) && (
          <div className="hairpin-marker__pulse"></div>
        )}
        {isBlocked && (
           <div className="hairpin-marker__blockage-icon">
              <svg viewBox="0 0 24 24" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
           </div>
        )}
      </div>
    </AdvancedMarker>
  );
};

/**
 * LandmarkMarker — Custom marker for start/end points
 */
const LandmarkMarker = ({ landmark }) => {
  return (
    <AdvancedMarker
      position={{ lat: landmark.lat, lng: landmark.lng }}
      title={`${landmark.name} — ${landmark.desc}`}
    >
      <div className={`landmark-marker landmark-marker--${landmark.type}`}>
        {landmark.type === 'start' ? (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
            <path d="M5 3L19 12L5 21V3Z" fill="currentColor"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
            <path d="M5 4H7V2H17V4H19C20.1 4 21 4.9 21 6V20C21 21.1 20.1 22 19 22H5C3.9 22 3 21.1 3 20V6C3 4.9 3.9 4 5 4ZM12 18L17 13H14V8H10V13H7L12 18Z" fill="currentColor"/>
          </svg>
        )}
      </div>
    </AdvancedMarker>
  );
};

const DifficultSectionMarker = ({ section, bends }) => {
  const start = bends.find(b => b.id === section.startId);
  const end = bends.find(b => b.id === section.endId);
  if (!start || !end) return null;
  const midLat = (start.lat + end.lat) / 2;
  const midLng = (start.lng + end.lng) / 2;
  
  return (
    <AdvancedMarker
      position={{ lat: midLat, lng: midLng }}
      title={`Difficult Section: ${section.name}`}
    >
      <div className="difficult-section-marker">
         <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
         </svg>
      </div>
    </AdvancedMarker>
  );
};

/**
 * MapComponent — Main Map with Traffic Layer & Hairpin Bend Markers
 * 
 * Features:
 * - Google Maps with live traffic overlay
 * - 9 numbered hairpin bend markers
 * - Start/end landmark markers (Adivaram & Lakkidi)
 * - Info window on selected hairpin bend
 * - Dark-styled map
 */
const MapComponent = ({ locationData, blockedBends = [], difficultSections = [] }) => {
  const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [selectedBend, setSelectedBend] = React.useState(null);

  // Handler for clicking hairpin markers
  const handleBendClick = useCallback((bendId) => {
    setSelectedBend((prev) => (prev === bendId ? null : bendId));
  }, []);

  // Close info window
  const handleInfoClose = useCallback(() => {
    setSelectedBend(null);
  }, []);

  // Show error if API key is missing
  if (!API_KEY) {
    return (
      <div className="map-error" id="map-error">
        <div className="map-error__icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
            <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M12 10V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="12" cy="18" r="1" fill="currentColor"/>
          </svg>
        </div>
        <h3>Google Maps API Key Missing</h3>
        <p>
          Add your API key to <code>.env</code> file:<br/>
          <code>VITE_GOOGLE_MAPS_API_KEY=your_key</code>
        </p>
      </div>
    );
  }

  // Default center: middle of the ghat road
  const center = locationData
    ? { lat: locationData.lat, lng: locationData.lng }
    : { lat: 11.4865, lng: 76.0175 };

  const zoom = locationData?.zoom || 14;

  // Find the selected bend data for info window
  const selectedBendData = HAIRPIN_BENDS.find((b) => b.id === selectedBend);

  return (
    <div className="map-container" id="map-container">
      <APIProvider apiKey={API_KEY}>
        <Map
          defaultCenter={center}
          defaultZoom={zoom}
          mapId="CHURAM_TRAFFIC_MAP"
          className="google-map"
          gestureHandling="cooperative"
          disableDefaultUI={false}
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: true,
            zoomControl: true,
          }}
        >
          {/* Live Traffic Layer */}
          <TrafficLayerComponent />

          {/* Hairpin Bend Markers (1-9) */}
          {HAIRPIN_BENDS.map((bend) => (
            <HairpinMarker
              key={bend.id}
              bend={bend}
              isSelected={selectedBend === bend.id}
              isBlocked={blockedBends.includes(bend.id)}
              onClick={handleBendClick}
            />
          ))}

          {/* Landmark Markers (Adivaram & Lakkidi) */}
          {LANDMARKS.map((landmark) => (
            <LandmarkMarker key={landmark.id} landmark={landmark} />
          ))}

          {/* Difficult Section Markers */}
          {difficultSections.map((section, idx) => (
            <DifficultSectionMarker key={idx} section={section} bends={HAIRPIN_BENDS} />
          ))}

          {/* Info Window for selected hairpin bend */}
          {selectedBendData && (
            <InfoWindow
              position={{ lat: selectedBendData.lat, lng: selectedBendData.lng }}
              onCloseClick={handleInfoClose}
              pixelOffset={[0, -40]}
            >
              <div className="info-window">
                <strong className="info-window__title">{selectedBendData.name}</strong>
                <p className="info-window__detail">
                  Elevation: {selectedBendData.elevation}
                </p>
                <p className="info-window__detail info-window__detail--muted">
                  Hairpin bend {selectedBendData.id} of 9
                </p>
              </div>
            </InfoWindow>
          )}
        </Map>
      </APIProvider>

      {/* Loading skeleton overlay (shows briefly before map loads) */}
      <div className="map-container__loading-overlay" aria-hidden="true">
        <div className="map-container__skeleton"></div>
      </div>
    </div>
  );
};

export default MapComponent;
