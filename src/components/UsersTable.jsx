import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Controls
  const [search, setSearch] = useState('');
  const [sortDir, setSortDir] = useState('asc'); // 'asc' | 'desc'
  const [filterCity, setFilterCity] = useState('');

  // Fetch data
  useEffect(() => {
    const abortController = new AbortController();

    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users', {
          signal: abortController.signal
        });
        setUsers(response.data);
      } catch (err) {
        if (axios.isCancel(err)) {
          return;
        }

        if (err.response) {
          setError(`Server Error: ${err.response.status} - ${err.response.data?.message || err.response.statusText}`);
        } else if (err.request) {
          setError('Network Error: Please check your internet connection and try again.');
        } else {
          setError(`Unexpected Error: ${err.message}`);
        }
      } finally {
        if (!abortController.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      abortController.abort();
    };
  }, []);

  // Unique cities for filter dropdown
  const cities = useMemo(() => {
    return ['', ...new Set(users.map(u => u.address.city))].sort();
  }, [users]);

  // Filtered + sorted data
  const tableData = useMemo(() => {
    let data = [...users];

    // Search by name or email
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }

    // Filter by city
    if (filterCity) {
      data = data.filter(u => u.address.city === filterCity);
    }

    // Sort by name
    data.sort((a, b) =>
      sortDir === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

    return data;
  }, [users, search, sortDir, filterCity]);

  const toggleSort = () => setSortDir(d => d === 'asc' ? 'desc' : 'asc');

  const getAvatar = (name) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  const avatarColors = [
    'bg-purple-400', 'bg-blue-400', 'bg-green-400', 'bg-orange-400',
    'bg-pink-400', 'bg-teal-400', 'bg-red-400', 'bg-indigo-400',
    'bg-yellow-400', 'bg-cyan-400',
  ];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-card">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="text-base font-semibold text-gray-800">Users Directory</h2>
          <p className="text-xs text-gray-400 mt-0.5">Fetched from JSONPlaceholder API</p>
        </div>
        <span className="text-xs bg-purple-50 text-primary font-semibold px-3 py-1.5 rounded-full">
          {tableData.length} Users
        </span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-5">
        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 flex-1 min-w-[200px]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-gray-400 shrink-0">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm text-gray-600 placeholder-gray-400 flex-1 focus:outline-none"
          />
          {search && (
            <button onClick={() => setSearch('')} className="text-gray-400 hover:text-gray-600">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          )}
        </div>

        {/* Sort Button */}
        <button
          onClick={toggleSort}
          className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm text-gray-600 font-medium hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M3 6h18M7 12h10M11 18h2" />
          </svg>
          Name: {sortDir === 'asc' ? 'A → Z' : 'Z → A'}
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-400">
            {sortDir === 'asc'
              ? <path d="M7 10l5 5 5-5z" />
              : <path d="M7 14l5-5 5 5z" />}
          </svg>
        </button>

        {/* Filter by City */}
        <div className="relative">
          <select
            value={filterCity}
            onChange={e => setFilterCity(e.target.value)}
            className="appearance-none bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 pr-8 text-sm text-gray-600 font-medium hover:border-primary focus:border-primary transition-colors cursor-pointer focus:outline-none"
          >
            <option value="">All Cities</option>
            {cities.filter(c => c).map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <path d="M7 10l5 5 5-5z" />
          </svg>
        </div>

        {/* Clear Filters */}
        {(filterCity || sortDir !== 'asc') && (
          <button
            onClick={() => {
              setFilterCity('');
              setSortDir('asc');
            }}
            className="flex items-center gap-2 bg-red-50/50 border border-red-100 rounded-xl px-4 py-2 text-sm text-red-600 font-medium hover:bg-red-50 hover:border-red-200 transition-colors whitespace-nowrap"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear Filters
          </button>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <p className="text-sm text-gray-400 font-medium">Fetching users...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="flex flex-col items-center justify-center py-12 gap-3">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="#e17055" className="w-6 h-6">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-red-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-xs text-primary font-medium underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Table */}
      {!loading && !error && (
        <>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left text-xs text-gray-400 font-semibold uppercase tracking-wide px-4 py-3">
                    <button onClick={toggleSort} className="flex items-center gap-1 hover:text-primary transition-colors">
                      Name
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                        {sortDir === 'asc'
                          ? <path d="M7 10l5 5 5-5z" />
                          : <path d="M7 14l5-5 5 5z" />}
                      </svg>
                    </button>
                  </th>
                  <th className="text-left text-xs text-gray-400 font-semibold uppercase tracking-wide px-4 py-3">Email</th>
                  <th className="text-left text-xs text-gray-400 font-semibold uppercase tracking-wide px-4 py-3">Company</th>
                  <th className="text-left text-xs text-gray-400 font-semibold uppercase tracking-wide px-4 py-3">City</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {tableData.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-gray-400 text-sm">
                      No users found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  tableData.map((user, idx) => (
                    <tr key={user.id} className="hover:bg-purple-50/40 transition-colors group">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                            {getAvatar(user.name)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
                            <p className="text-xs text-gray-400">@{user.username}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <a href={`mailto:${user.email}`} className="text-primary hover:underline text-sm">
                          {user.email}
                        </a>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-gray-700 font-medium text-sm">{user.company.name}</p>
                          <p className="text-xs text-gray-400 truncate max-w-[180px]">{user.company.catchPhrase}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
                          <svg viewBox="0 0 24 24" fill="#a29bfe" className="w-3.5 h-3.5">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                          </svg>
                          {user.address.city}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3 text-right">
            Showing {tableData.length} of {users.length} users
          </p>
        </>
      )}
    </div>
  );
};

export default UsersTable;
