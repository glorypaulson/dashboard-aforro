import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const data = [
  { day: 'Mon',  Online: 180, Offline: 140 },
  { day: 'Tue',  Online: 220, Offline: 160 },
  { day: 'Wed',  Online: 160, Offline: 120 },
  { day: 'Thu',  Online: 240, Offline: 190 },
  { day: 'Fri',  Online: 200, Offline: 150 },
  { day: 'Sat',  Online: 170, Offline: 130 },
  { day: 'Sun',  Online: 250, Offline: 200 },
];

const TotalRevenue = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card h-full">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Total Revenue</h2>
      <div style={{ width: '100%', height: 210 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="30%" barGap={4} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }}
            cursor={{ fill: '#f8f9ff' }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          />
          <Bar dataKey="Online"  fill="#6c5ce7" radius={[4, 4, 0, 0]} name="Online Sales" />
          <Bar dataKey="Offline" fill="#00cec9" radius={[4, 4, 0, 0]} name="Offline Sales" />
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TotalRevenue;
