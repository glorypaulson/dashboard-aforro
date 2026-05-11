import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-[220px] right-0 h-[68px] bg-white z-10 flex items-center justify-between px-8 border-b border-gray-100 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      {/* Search */}
      <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2 w-64 border border-gray-100">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-gray-400">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Search here..."
          className="bg-transparent text-sm text-gray-600 placeholder-gray-400 flex-1 focus:outline-none"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Language */}
        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium cursor-pointer hover:text-primary transition-colors">
          <span className="text-base">🇺🇸</span>
          <span>Eng (US)</span>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-400">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </div>

        {/* Notification Bell */}
        <button className="relative w-9 h-9 bg-orange-50 rounded-full flex items-center justify-center hover:bg-orange-100 transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="#e17055" strokeWidth="2" className="w-5 h-5">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent-pink overflow-hidden flex items-center justify-center text-white font-bold text-sm">
            M
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-gray-700 group-hover:text-primary transition-colors">Musfiq</p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-400">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Header;
