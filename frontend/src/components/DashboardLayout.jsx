import React, { useState } from 'react';
import TopBar from './TopBar';
import BottomNav from './BottomNav';
import StatusView from './StatusView';
import WeatherView from './WeatherView';
import EmergencyView from './EmergencyView';
import ExploreView from './ExploreView';
import './DashboardLayout.css';

const DashboardLayout = ({ locationData }) => {
  const [activeTab, setActiveTab] = useState('status');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'status':
        return <StatusView locationData={locationData} setActiveTab={setActiveTab} />;
      case 'weather':
        return <WeatherView />;
      case 'alerts': // Emergency view
        return <EmergencyView locationData={locationData} />;
      case 'explore':
        return <ExploreView locationData={locationData} />;
      default:
        return (
          <div className="view-placeholder">
            <h2>Select a tab</h2>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-layout">
      <TopBar />
      <main className="dashboard-main-content">
        {renderActiveView()}
      </main>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default DashboardLayout;
