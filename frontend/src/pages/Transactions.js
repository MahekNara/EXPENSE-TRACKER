import React, { useEffect, useState, useCallback } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Pencil, Trash2 } from 'lucide-react';
import { transactionAPI } from '../utils/api';
import { getCategoryIcon } from '../utils/categoryIcons';
import AddTransactionModal from '../components/common/AddTransactionModal';
import AddCategoryModal from '../components/common/AddCategoryModal';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddTx, setShowAddTx] = useState(false);
  const [showAddCat, setShowAddCat] = useState(false);
  const [editTx, setEditTx] = useState(null);

  const fetchTransactions = useCallback(() => {
    setLoading(true);
    transactionAPI.getAll()
      .then(({ data }) => setTransactions(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchTransactions(); }, [fetchTransactions]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await transactionAPI.delete(id);
      fetchTransactions();
    } catch (err) {
      alert('Failed to delete transaction.');
    }
  };

  // Expense breakdown for donut
  const expenseTxs = transactions.filter(t => t.type === 'expense');
  const catMap = {};
  expenseTxs.forEach(t => {
    const key = t.category?.name || 'Others';
    const color = t.category?.color || '#6b7280';
    const icon = t.category?.icon || 'tag';
    if (!catMap[key]) catMap[key] = { name: key, value: 0, color, icon };
    catMap[key].value += t.amount;
  });
  const pieData = Object.values(catMap).sort((a, b) => b.value - a.value);
  const totalExp = pieData.reduce((s, d) => s + d.value, 0);

  return (
    <>
      <div className="transactions-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Transactions</h1>
        <div className="transactions-actions">
          <button className="btn-add-transaction" onClick={() => { setEditTx(null); setShowAddTx(true); }}>
            Add Transaction
          </button>
          <button className="btn-add-category" onClick={() => setShowAddCat(true)}>
            Add Category
          </button>
        </div>
      </div>

      <div className="transactions-layout">
        {/* Expense Breakdown */}
        <div className="breakdown-card">
          <div className="breakdown-title">Expense Breakdown</div>
          {pieData.length === 0 ? (
            <div className="empty-state">No expense data</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v, name) => [`₹${fmt(v)}`, name]} />
                </PieChart>
              </ResponsiveContainer>

              <div className="breakdown-list">
                {pieData.map(entry => (
                  <div className="breakdown-list-item" key={entry.name}>
                    {/* Category icon circle */}
                    <div
                      style={{
                        width: 22, height: 22, borderRadius: '50%',
                        background: entry.color, display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {getCategoryIcon(entry.icon, 12, '#fff')}
                    </div>
                    <span className="cat-name">{entry.name}</span>
                    <span className="cat-amount">{fmt(entry.value)}</span>
                    <span className="cat-pct">
                      {totalExp > 0 ? ((entry.value / totalExp) * 100).toFixed(2) : 0}%
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Transaction table */}
        <div>
          <div className="transaction-table-card">
            <div className="table-section-title">Transaction History</div>
            <div className="table-header-row">
              <span>Category</span>
              <span>Title</span>
              <span>Type</span>
              <span>Amount</span>
              <span>Actions</span>
            </div>

            {loading ? (
              <div className="loading-spinner">Loading...</div>
            ) : transactions.length === 0 ? (
              <div className="empty-state">No transactions yet. Add one!</div>
            ) : (
              transactions.map(tx => (
                <div className="transaction-row" key={tx._id}>
                  {/* Category with icon */}
                  <div className="transaction-category">
                    <div
                      className="cat-icon-circle"
                      style={{ background: tx.category?.color || '#6b7280' }}
                    >
                      {getCategoryIcon(tx.category?.icon || 'tag', 13, '#fff')}
                    </div>
                    <span style={{ fontSize: 12, color: '#6b7280' }}>
                      {tx.category?.name || 'Unknown'}
                    </span>
                  </div>

                  <div className="transaction-note">{tx.note}</div>

                  <div>
                    <span className={`type-badge ${tx.type}`}>{tx.type}</span>
                  </div>

                  <div className="transaction-amount">
                    {tx.type === 'expense' ? '-' : '+'}₹{fmt(tx.amount)}
                  </div>

                  <div className="transaction-actions">
                    <button
                      className="btn-icon edit"
                      title="Edit"
                      onClick={() => { setEditTx(tx); setShowAddTx(true); }}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      className="btn-icon delete"
                      title="Delete"
                      onClick={() => handleDelete(tx._id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {showAddTx && (
        <AddTransactionModal
          editData={editTx}
          onClose={() => { setShowAddTx(false); setEditTx(null); }}
          onSaved={() => { setShowAddTx(false); setEditTx(null); fetchTransactions(); }}
        />
      )}
      {showAddCat && (
        <AddCategoryModal
          onClose={() => setShowAddCat(false)}
          onSaved={() => setShowAddCat(false)}
        />
      )}
    </>
  );
};

export default Transactions;
