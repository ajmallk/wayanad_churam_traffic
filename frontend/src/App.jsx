import { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from './components/DashboardLayout';
import './index.css'; // New global styles

function App() {
  const [locData, setLocData] = useState(null);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/location/');
        setLocData(response.data);
      } catch (err) {
        console.error('Backend unavailable, using fallback coordinates:', err.message);
        setLocData({
          name: 'Wayanad Churam (Fallback)',
          lat: 11.4865,
          lng: 76.0175,
          zoom: 14,
        });
      }
    };

    fetchLocation();
  }, []);

  return (
    <DashboardLayout locationData={locData} />
  );
}

export default App;
