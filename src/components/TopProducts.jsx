import React from 'react';

const products = [
  { rank: '01', name: 'Home Decor Range',        popularity: 75, sales: '45k', color: 'bg-blue-400' },
  { rank: '02', name: 'Disney Princess Pink Bag III', popularity: 55, sales: '29k', color: 'bg-green-400' },
  { rank: '03', name: 'Bathroom Essentials',     popularity: 35, sales: '18k', color: 'bg-purple-400' },
  { rank: '04', name: 'Apple Smartwatches',      popularity: 48, sales: '25k', color: 'bg-orange-400' },
];

const TopProducts = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Top Products</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-400 uppercase tracking-wide">
              <th className="pb-3 text-left font-medium w-8">#</th>
              <th className="pb-3 text-left font-medium">Name</th>
              <th className="pb-3 text-left font-medium">Popularity</th>
              <th className="pb-3 text-right font-medium">Sales</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.map((p) => (
              <tr key={p.rank} className="hover:bg-gray-50 transition-colors">
                <td className="py-3 text-gray-400 text-xs font-medium">{p.rank}</td>
                <td className="py-3 text-gray-700 font-medium text-xs">{p.name}</td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 rounded-full h-1.5 min-w-[80px]">
                      <div
                        className={`h-1.5 rounded-full ${p.color}`}
                        style={{ width: `${p.popularity}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-right">
                  <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-lg">
                    {p.sales}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopProducts;
