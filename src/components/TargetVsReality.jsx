import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts';

const data = [
  { month: 'Jan', Reality: 80,  Target: 100 },
  { month: 'Feb', Reality: 100, Target: 120 },
  { month: 'Mar', Reality: 90,  Target: 110 },
  { month: 'Apr', Reality: 120, Target: 140 },
  { month: 'May', Reality: 110, Target: 130 },
  { month: 'Jun', Reality: 140, Target: 160 },
  { month: 'Jul', Reality: 130, Target: 150 },
];

const TargetVsReality = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card h-full">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Target vs Reality</h2>
      <div style={{ width: '100%', height: 170 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="30%" barGap={3} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }}
            cursor={{ fill: '#f8f9ff' }}
          />
          <Bar dataKey="Reality" fill="#fdcb6e" radius={[4, 4, 0, 0]} name="Reality Sales" />
          <Bar dataKey="Target"  fill="#6c5ce7" radius={[4, 4, 0, 0]} name="Target Sales" />
        </BarChart>
      </ResponsiveContainer>
      </div>
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-300 inline-block"></span>
            <span className="text-gray-500">Reality Sales <span className="text-gray-400 ml-1">Online</span></span>
          </div>
          <span className="font-bold text-gray-700">8,823</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary inline-block"></span>
            <span className="text-gray-500">Target Sales <span className="text-gray-400 ml-1">Commercial</span></span>
          </div>
          <span className="font-bold text-gray-700">13,123</span>
        </div>
      </div>
    </div>
  );
};

export default TargetVsReality;
