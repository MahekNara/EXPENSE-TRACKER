const { validationResult } = require('express-validator');
const User = require('../models/User');
const Category = require('../models/Category');

const DEFAULT_CATEGORIES = [
  { name: 'Food', icon: 'utensils', color: '#ef4444' },
  { name: 'Transport', icon: 'car', color: '#f97316' },
  { name: 'Clothes', icon: 'shirt', color: '#3b82f6' },
  { name: 'Healthcare', icon: 'heart-pulse', color: '#eab308' },
  { name: 'Education', icon: 'book', color: '#8b5cf6' },
  { name: 'Entertainment', icon: 'music', color: '#ec4899' },
  { name: 'Pets', icon: 'paw-print', color: '#06b6d4' },
  { name: 'Books', icon: 'book-open', color: '#dc2626' },
  { name: 'Others', icon: 'circle', color: '#1f2937' },
  { name: 'Income', icon: 'circle-dollar-sign', color: '#22c55e' },
];

exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { firstName, lastName, email, phone, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already registered' });

    const user = await User.create({ firstName, lastName, email, phone, password });
    const cats = DEFAULT_CATEGORIES.map(c => ({ ...c, user: user._id }));
    await Category.insertMany(cats);

    req.session.userId = user._id;

    res.status(201).json({
      _id: user._id, firstName: user.firstName,
      lastName: user.lastName, email: user.email, phone: user.phone,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select('+password');
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid email or password' });

    req.session.userId = user._id;

    res.json({
      _id: user._id, firstName: user.firstName,
      lastName: user.lastName, email: user.email, phone: user.phone,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ message: 'Logout failed' });
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out successfully' });
  });
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
