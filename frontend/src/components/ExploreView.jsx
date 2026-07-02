import React, { useState, useMemo } from 'react';
import './ExploreView.css';

const MOCK_PLACES = {
  fuel: [
    { id: 'f1', name: 'Vythiri Fuel Stop', lat: 11.532, lng: 76.040, type: 'Fuel Pump' },
    { id: 'f2', name: 'Lakkidi IndianOil', lat: 11.515, lng: 76.012, type: 'Fuel Pump' },
    { id: 'f3', name: 'Adivaram Reliance', lat: 11.470, lng: 76.030, type: 'Fuel Pump' },
  ],
  food: [
    { id: 'r1', name: 'Churam View Restaurant', type: 'Restaurant', lat: 11.490, lng: 76.018 },
    { id: 'r2', name: 'Spice Garden Eatery', type: 'Restaurant', lat: 11.505, lng: 76.015 },
  ],
  resorts: [
    { id: 'h1', name: 'Wayanad Wild Resort', type: 'Resort', lat: 11.510, lng: 76.020 },
    { id: 'h2', name: 'Lakkidi Village Resort', type: 'Resort', lat: 11.520, lng: 76.010 },
  ],
  ev: [
    { id: 'e1', name: 'Zeon Charging Station', type: 'EV Charging', lat: 11.518, lng: 76.015 },
  ]
};

const CATEGORIES = [
  { id: 'fuel', label: 'Fuel Pumps', icon: '⛽' },
  { id: 'food', label: 'Restaurants', icon: '🍽️' },
  { id: 'resorts', label: 'Resorts', icon: '🏨' },
  { id: 'ev', label: 'EV Charging', icon: '⚡' },
];

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

const ExploreView = ({ locationData }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const userLat = locationData?.lat || 11.4865;
  const userLng = locationData?.lng || 76.0175;

  const places = useMemo(() => {
    if (!selectedCategory) return [];
    let list = [...(MOCK_PLACES[selectedCategory] || [])];
    
    // Calculate distance
    list = list.map(place => {
      if (place.lat && place.lng) {
        place.distance = getDistance(userLat, userLng, place.lat, place.lng);
      }
      return place;
    });

    // Always sort by distance if available, especially required for fuel
    list.sort((a, b) => (a.distance || 999) - (b.distance || 999));

    return list;
  }, [selectedCategory, userLat, userLng]);

  return (
    <div className="explore-view">
      {!selectedCategory ? (
        <>
          <h2 className="explore-title">Explore Nearby</h2>
          <div className="categories-grid">
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id} 
                className="category-btn dashboard-card"
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-label font-mono">{cat.label}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="explore-header">
            <button className="back-btn font-mono" onClick={() => setSelectedCategory(null)}>
              ← BACK
            </button>
            <h2 className="explore-title">{CATEGORIES.find(c => c.id === selectedCategory)?.label}</h2>
          </div>
          <div className="places-list">
            {places.map(place => (
              <div key={place.id} className="dashboard-card place-card">
                <div className="place-info">
                  <h3>{place.name}</h3>
                  <span className="place-type text-muted font-mono">{place.type}</span>
                </div>
                {place.distance !== undefined && (
                  <div className="place-distance font-mono text-green">
                    {place.distance.toFixed(1)} km
                  </div>
                )}
              </div>
            ))}
            {places.length === 0 && <p className="text-muted font-mono">No places found in this category.</p>}
          </div>
        </>
      )}
    </div>
  );
};

export default ExploreView;
