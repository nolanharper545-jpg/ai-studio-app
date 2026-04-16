import React, { useState } from 'react';
import { ViewState } from './types';
import { Layout } from './components/Layout';
import { Dashboard, Members, MusicLibrary, MediaCenter } from './components/Features';
import { TourManager, MerchStore, FanZone } from './components/Commercial';
import { AdminDashboard, SupportPage } from './components/AdminSupport';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>('support');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard setView={setView} />;
      case 'members': return <Members />;
      case 'music': return <MusicLibrary />;
      case 'media': return <MediaCenter />;
      case 'tour': return <TourManager />;
      case 'merch': return <MerchStore />;
      case 'fans': return <FanZone />;
      case 'admin': return <AdminDashboard />;
      case 'support': return <SupportPage />;
      default: return <Dashboard setView={setView} />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setView}>
      {renderView()}
    </Layout>
  );
};

export default App;