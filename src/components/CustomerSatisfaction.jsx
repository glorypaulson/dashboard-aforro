import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan', LastMonth: 3500, ThisMonth: 4000 },
  { month: 'Feb', LastMonth: 3200, ThisMonth: 3800 },
  { month: 'Mar', LastMonth: 3800, ThisMonth: 4200 },
  { month: 'Apr', LastMonth: 3100, ThisMonth: 3900 },
  { month: 'May', LastMonth: 3600, ThisMonth: 4100 },
  { month: 'Jun', LastMonth: 3004, ThisMonth: 4504 },
];

const CustomerSatisfaction = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card h-full">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Customer Satisfaction</h2>
      <div style={{ width: '100%', height: 190 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradLast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00b894" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#00b894" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="gradThis" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6c5ce7" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#6c5ce7" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }}
            formatter={(v) => [`$${v.toLocaleString()}`, '']}
            cursor={{ stroke: '#a29bfe', strokeWidth: 1.5, strokeDasharray: '4 4' }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          />
          <Area type="monotone" dataKey="LastMonth" stroke="#00b894" strokeWidth={2} fill="url(#gradLast)" name="Last Month" dot={{ r: 3, fill: '#00b894' }} />
          <Area type="monotone" dataKey="ThisMonth" stroke="#6c5ce7" strokeWidth={2} fill="url(#gradThis)" name="This Month" dot={{ r: 3, fill: '#6c5ce7' }} />
        </AreaChart>
      </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1 px-1">
        <span className="font-semibold text-gray-700">Last: $3,004</span>
        <span className="font-semibold text-primary">This: $4,504</span>
      </div>
    </div>
  );
};

export default CustomerSatisfaction;
