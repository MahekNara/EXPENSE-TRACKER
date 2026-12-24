import React, { useEffect, useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts';
import { transactionAPI } from '../utils/api';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

const fmtMonth = (str) => {
  if (!str) return '';
  const [year, month] = str.split('-');
  return new Date(year, month - 1).toLocaleString('default', { month: 'short', year: '2-digit' });
};

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    transactionAPI.getStats()
      .then(({ data }) => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner">Loading dashboard...</div>;
  if (!stats) return <div className="empty-state">Could not load stats.</div>;

  const {
    totalIncome,
    totalExpense,
    mostSpentCategory,
    leastIncomeCategory,
    balanceOverTime,
    expenseByCategory
  } = stats;

  const lineData = (balanceOverTime || []).map(d => ({
    name: fmtMonth(d.month),
    balance: d.balance,
  }));

  const barData = (balanceOverTime || []).map(d => ({
    name: fmtMonth(d.month),
    income: d.income,
    expense: d.expense,
  }));

  const totalExp = Object.values(expenseByCategory || {}).reduce((s, v) => s + v, 0);

  const breakdownEntries = Object.entries(expenseByCategory || {})
    .sort((a, b) => b[1] - a[1]);

  // 🎨 Colors
  const COLORS = [
    '#ef4444','#f97316','#3b82f6','#eab308','#8b5cf6',
    '#ec4899','#06b6d4','#dc2626','#1f2937','#22c55e'
  ];

  // ✅ Derived values
  const leastSpentCategory =
    breakdownEntries.length > 0
      ? breakdownEntries[breakdownEntries.length - 1][0]
      : null;

  const mostSpentColor = COLORS[0];

  const leastSpentColor =
    COLORS[(breakdownEntries.length - 1) % COLORS.length];

  return (
    <>
      <h1 className="page-title">Dashboard</h1>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Income</div>
          <div className="stat-value">₹{fmt(totalIncome)}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Expense</div>
          <div className="stat-value">₹{fmt(totalExpense)}</div>
        </div>

        {/* Most Spent */}
        <div className="stat-card">
          <div className="stat-label">Most Spent Category</div>
          <div className="stat-category">
            <div
              className="stat-category-icon"
              style={{ background: mostSpentColor }}
            >
              <span style={{ fontSize: 10, color: '#fff' }}>●</span>
            </div>
            <span className="stat-category-name">
              {mostSpentCategory}
            </span>
          </div>
        </div>

        {/* Least Spent */}
        <div className="stat-card">
          <div className="stat-label">Least Spent Category</div>
          <div className="stat-category">
            <div
              className="stat-category-icon"
              style={{ background: leastSpentColor }}
            >
              <span style={{ fontSize: 10, color: '#fff' }}>●</span>
            </div>
            <span className="stat-category-name">
              {leastSpentCategory}
            </span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Balance Chart */}
        <div className="chart-card">
          <div className="chart-title">Balance Overtime</div>
          {lineData.length === 0 ? (
            <div className="empty-state" style={{ minHeight: 180 }}>No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={v => [`₹${fmt(v)}`, 'Balance']} />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#ef4444' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Breakdown */}
        <div className="chart-card">
          <div className="chart-title">Monthly Expenses Breakdown</div>
          {breakdownEntries.length === 0 ? (
            <div className="empty-state">No expense data</div>
          ) : (
            <div className="breakdown-list" style={{ overflowY: 'auto', maxHeight: 320 }}>
              {breakdownEntries.map(([cat, amt], i) => {
                const pct = totalExp > 0 ? (amt / totalExp) * 100 : 0;
                const color = COLORS[i % COLORS.length];

                return (
                  <div className="breakdown-item" key={cat} style={{ marginBottom: 14 }}>
                    <div className="breakdown-bar-row">
                      <span className="breakdown-dot" style={{ background: color }} />
                      <span className="breakdown-label">{cat}</span>
                      <span style={{ fontSize: 12, color: '#6b7280', marginRight: 6 }}>
                        ₹{fmt(amt)}
                      </span>
                      <span className="breakdown-percent">
                        {pct.toFixed(1)}%
                      </span>
                    </div>

                    <div className="breakdown-bar-track">
                      <div
                        className="breakdown-bar-fill"
                        style={{ width: `${pct}%`, background: color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="chart-card-full">
        <div className="chart-title">Monthly Income vs Expense</div>
        {barData.length === 0 ? (
          <div className="empty-state">No data yet</div>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v, name) => [
                  `₹${fmt(v)}`,
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
              />
              <Bar dataKey="income" fill="#3b3bd4" radius={[3,3,0,0]} />
              <Bar dataKey="expense" fill="#a5b4fc" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </>
  );
};

export default Dashboard;