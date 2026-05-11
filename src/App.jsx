import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import './index.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="font-inter min-h-screen bg-dashboard-bg">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <Header />

      {/* Main Content */}
      <main className="ml-[220px] pt-[68px] min-h-screen">
        <div className="p-6">
          {activePage === 'Dashboard' && <Dashboard />}

          {activePage !== 'Dashboard' && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
                <svg viewBox="0 0 24 24" fill="#6c5ce7" className="w-8 h-8">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-700 mb-1">{activePage}</h2>
              <p className="text-sm text-gray-400">This page is coming soon.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
