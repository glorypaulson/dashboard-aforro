import React from 'react';

const navItems = [
  {
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
      </svg>
    ),
    active: true,
  },
  {
    label: 'Leaderboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M7.5 21H2V9h5.5v12zm7.25-18h-5.5v18h5.5V3zM22 11h-5.5v10H22V11z"/>
      </svg>
    ),
  },
  {
    label: 'Order',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
      </svg>
    ),
  },
  {
    label: 'Products',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20 6h-2.18c.07-.44.18-.88.18-1.36C18 2.06 15.94 0 13.36 0c-1.46 0-2.75.71-3.58 1.78L12 4.16l2.22-2.38C14.8 1.27 15.54 1 16.36 1c1.65 0 3 1.35 3 3 0 1.65-1.35 3-3 3H12v2h4.36C19.47 9 22 11.53 22 14.64c0 3.11-2.53 5.64-5.64 5.64H12v2h4.36c4.22 0 7.64-3.42 7.64-7.64C24 10.06 22.3 7.4 20 6zM12 20H7.64C4.53 20 2 17.47 2 14.36c0-2.61 1.7-4.82 4-5.62V6.7C2.91 7.55 0 10.63 0 14.36 0 18.58 3.42 22 7.64 22H12v-2zm0-7H7v-2h5v2z"/>
      </svg>
    ),
  },
  {
    label: 'Sales Report',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
      </svg>
    ),
  },
  {
    label: 'Messages',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
      </svg>
    ),
  },
  {
    label: 'Settings',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
      </svg>
    ),
  },
  {
    label: 'Sign Out',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
      </svg>
    ),
  },
];

const Sidebar = ({ activePage, setActivePage }) => {
  return (
    <aside className="fixed left-0 top-0 h-full w-[220px] bg-white flex flex-col z-20 shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-md">
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <span className="text-xl font-bold text-gray-800">Dabang</span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activePage === item.label;
            return (
              <li key={item.label}>
                <button
                  onClick={() => setActivePage(item.label)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                    ${isActive
                      ? 'bg-primary text-white shadow-md shadow-primary/30'
                      : 'text-gray-500 hover:bg-purple-50 hover:text-primary'
                    }`}
                >
                  <span className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-primary'}>
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Pro Banner */}
      <div className="m-4 rounded-2xl bg-gradient-to-br from-primary to-purple-400 p-4 text-white text-center shadow-lg">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <p className="font-bold text-sm">Dabang Pro</p>
        <p className="text-xs text-white/80 mt-0.5 mb-3">Get access to all features on Dabang</p>
        <button className="w-full bg-white text-primary text-xs font-semibold py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
          Get Pro
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
