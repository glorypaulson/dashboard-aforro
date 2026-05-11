import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan', Volume: 900,  Services: 500 },
  { month: 'Feb', Volume: 1100, Services: 600 },
  { month: 'Mar', Volume: 800,  Services: 450 },
  { month: 'Apr', Volume: 1300, Services: 700 },
  { month: 'May', Volume: 1050, Services: 550 },
  { month: 'Jun', Volume: 1135, Services: 635 },
];

const VolumeVsServiceLevel = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card h-full">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Volume vs Service Level</h2>
      <div style={{ width: '100%', height: 190 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="30%" barGap={3} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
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
          <Bar dataKey="Volume"   fill="#6c5ce7" radius={[4, 4, 0, 0]} name="Volume" />
          <Bar dataKey="Services" fill="#00b894" radius={[4, 4, 0, 0]} name="Services" />
        </BarChart>
      </ResponsiveContainer>
      </div>
      <div className="flex items-center gap-6 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary inline-block"></span>
          Volume <span className="font-bold text-gray-700 ml-1">1,135</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: '#00b894' }}></span>
          Services <span className="font-bold text-gray-700 ml-1">635</span>
        </div>
      </div>
    </div>
  );
};

export default VolumeVsServiceLevel;
