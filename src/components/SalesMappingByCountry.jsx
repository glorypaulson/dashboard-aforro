import React from 'react';

// Simple SVG world map placeholder with colored regions
const SalesMappingByCountry = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card">
      <h2 className="text-base font-semibold text-gray-800 mb-3">Sales Mapping by Country</h2>
      <div className="flex items-center justify-center">
        {/* Simplified world map using SVG ellipses as continents */}
        <svg viewBox="0 0 400 200" className="w-full" style={{height: 180}}>
          {/* Ocean */}
          <rect width="400" height="200" rx="12" fill="#f0f4ff"/>
          {/* North America */}
          <ellipse cx="80" cy="80" rx="55" ry="45" fill="#00b894" opacity="0.7"/>
          {/* South America */}
          <ellipse cx="110" cy="145" rx="35" ry="40" fill="#fdcb6e" opacity="0.8"/>
          {/* Europe */}
          <ellipse cx="195" cy="70" rx="30" ry="28" fill="#6c5ce7" opacity="0.8"/>
          {/* Africa */}
          <ellipse cx="205" cy="130" rx="32" ry="42" fill="#e17055" opacity="0.7"/>
          {/* Asia */}
          <ellipse cx="300" cy="75" rx="70" ry="45" fill="#6c5ce7" opacity="0.5"/>
          {/* Australia */}
          <ellipse cx="320" cy="150" rx="35" ry="25" fill="#fd79a8" opacity="0.7"/>
          {/* Dots for cities */}
          {[
            [80,75],[110,140],[195,65],[205,120],[290,70],[318,148]
          ].map(([cx,cy],i) => (
            <circle key={i} cx={cx} cy={cy} r={4} fill="white" stroke="#6c5ce7" strokeWidth={1.5}/>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default SalesMappingByCountry;
