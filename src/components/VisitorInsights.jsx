import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan', Loyal: 200, New: 150, Unique: 100 },
  { month: 'Feb', Loyal: 240, New: 180, Unique: 130 },
  { month: 'Mar', Loyal: 210, New: 170, Unique: 120 },
  { month: 'Apr', Loyal: 280, New: 220, Unique: 160 },
  { month: 'May', Loyal: 260, New: 200, Unique: 150 },
  { month: 'Jun', Loyal: 300, New: 250, Unique: 190 },
  { month: 'Jul', Loyal: 310, New: 260, Unique: 200 },
  { month: 'Aug', Loyal: 290, New: 240, Unique: 180 },
  { month: 'Sep', Loyal: 320, New: 270, Unique: 210 },
  { month: 'Oct', Loyal: 280, New: 230, Unique: 170 },
  { month: 'Nov', Loyal: 300, New: 250, Unique: 190 },
  { month: 'Dec', Loyal: 310, New: 260, Unique: 200 },
];

const VisitorInsights = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card h-full">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Visitor Insights</h2>
      <div style={{ width: '100%', height: 190 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }}
            cursor={{ stroke: '#a29bfe', strokeWidth: 1.5, strokeDasharray: '4 4' }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          />
          <Line type="monotone" dataKey="Loyal"  stroke="#6c5ce7" strokeWidth={2.5} dot={false} name="Loyal Customers" />
          <Line type="monotone" dataKey="New"    stroke="#e17055" strokeWidth={2.5} dot={false} name="New Customers" />
          <Line type="monotone" dataKey="Unique" stroke="#00b894" strokeWidth={2.5} dot={false} name="Unique Customers" />
        </LineChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
};

export default VisitorInsights;
