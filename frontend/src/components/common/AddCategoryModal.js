import React, { useState } from 'react';
import { X } from 'lucide-react';
import { categoryAPI } from '../../utils/api';

const ICONS = [
  'utensils', 'car', 'shirt', 'heart-pulse', 'book', 'music',
  'paw-print', 'book-open', 'circle', 'circle-dollar-sign',
  'shopping-bag', 'home', 'plane', 'coffee', 'gift', 'tag'
];

const AddCategoryModal = ({ onClose, onSaved }) => {
  const [form, setForm] = useState({ name: '', icon: '', color: '#6366f1' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name) { setError('Category name is required.'); return; }
    setLoading(true);
    try {
      await categoryAPI.add(form);
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add category.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Add Category</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Groceries"
              required
            />
          </div>

          <div className="form-group">
            <label>Icon</label>
            <select name="icon" value={form.icon} onChange={handleChange}>
              <option value="">Select...</option>
              {ICONS.map(icon => (
                <option key={icon} value={icon}>{icon}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Color</label>
            <input
              type="color"
              name="color"
              value={form.color}
              onChange={handleChange}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Add Category'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryModal;
