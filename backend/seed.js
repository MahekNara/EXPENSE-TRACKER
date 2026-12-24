const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Category = require('./models/Category');
const Transaction = require('./models/Transaction');

const MONGO_URI = process.env.MONGO_URI;

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('✅ Connected');

  // Purana data saaf karo
  await User.deleteMany({});
  await Category.deleteMany({});
  await Transaction.deleteMany({});
  console.log('🗑️ Old data cleared');

  // User banao
  const user = await User.create({
    firstName: 'Rahul',
    lastName: 'Sharma',
    email: 'admin@ves.ac.in',
    phone: '9876543210',
    password: 'abcd1234'
  });
  console.log('👤 User created:', user.email);

  // Categories banao
  const categories = await Category.insertMany([
    { user: user._id, name: 'Food', icon: 'utensils', color: '#ef4444' },
    { user: user._id, name: 'Transport', icon: 'car', color: '#f97316' },
    { user: user._id, name: 'Clothes', icon: 'shirt', color: '#3b82f6' },
    { user: user._id, name: 'Healthcare', icon: 'heart-pulse', color: '#eab308' },
    { user: user._id, name: 'Education', icon: 'book', color: '#8b5cf6' },
    { user: user._id, name: 'Entertainment', icon: 'music', color: '#ec4899' },
    { user: user._id, name: 'Pets', icon: 'paw-print', color: '#06b6d4' },
    { user: user._id, name: 'Books', icon: 'book-open', color: '#dc2626' },
    { user: user._id, name: 'Others', icon: 'circle', color: '#1f2937' },
    { user: user._id, name: 'Income', icon: 'circle-dollar-sign', color: '#22c55e' },
  ]);
  console.log('📂 Categories created');

  const cat = (name) => categories.find(c => c.name === name)._id;

  // Transactions banao
  await Transaction.insertMany([
    // Income
    { user: user._id, note: 'Monthly Salary', amount: 50000, type: 'income', date: new Date('2024-11-01'), category: cat('Income') },
    { user: user._id, note: 'Freelance Project', amount: 15000, type: 'income', date: new Date('2024-11-15'), category: cat('Income') },
    { user: user._id, note: 'Monthly Salary', amount: 50000, type: 'income', date: new Date('2024-12-01'), category: cat('Income') },
    { user: user._id, note: 'Interest Income', amount: 3000, type: 'income', date: new Date('2024-12-10'), category: cat('Income') },
    { user: user._id, note: 'Monthly Salary', amount: 50000, type: 'income', date: new Date('2025-01-01'), category: cat('Income') },
    { user: user._id, note: 'Bonus', amount: 20000, type: 'income', date: new Date('2025-01-20'), category: cat('Income') },
    { user: user._id, note: 'Monthly Salary', amount: 50000, type: 'income', date: new Date('2025-02-01'), category: cat('Income') },
    { user: user._id, note: 'Monthly Salary', amount: 50000, type: 'income', date: new Date('2025-03-01'), category: cat('Income') },

    // Expenses - Food
    { user: user._id, note: 'Grocery Shopping', amount: 3500, type: 'expense', date: new Date('2024-11-05'), category: cat('Food') },
    { user: user._id, note: 'Restaurant Dinner', amount: 1200, type: 'expense', date: new Date('2024-11-18'), category: cat('Food') },
    { user: user._id, note: 'Zomato Order', amount: 450, type: 'expense', date: new Date('2024-12-03'), category: cat('Food') },
    { user: user._id, note: 'Grocery Shopping', amount: 4000, type: 'expense', date: new Date('2024-12-15'), category: cat('Food') },
    { user: user._id, note: 'Swiggy Order', amount: 350, type: 'expense', date: new Date('2025-01-08'), category: cat('Food') },
    { user: user._id, note: 'Grocery Shopping', amount: 3800, type: 'expense', date: new Date('2025-01-22'), category: cat('Food') },
    { user: user._id, note: 'Cafe Coffee', amount: 600, type: 'expense', date: new Date('2025-02-10'), category: cat('Food') },
    { user: user._id, note: 'Grocery Shopping', amount: 3200, type: 'expense', date: new Date('2025-03-05'), category: cat('Food') },

    // Expenses - Transport
    { user: user._id, note: 'Uber Cab', amount: 850, type: 'expense', date: new Date('2024-11-08'), category: cat('Transport') },
    { user: user._id, note: 'Petrol', amount: 2000, type: 'expense', date: new Date('2024-11-20'), category: cat('Transport') },
    { user: user._id, note: 'Metro Card Recharge', amount: 500, type: 'expense', date: new Date('2024-12-05'), category: cat('Transport') },
    { user: user._id, note: 'Ola Cab', amount: 650, type: 'expense', date: new Date('2025-01-12'), category: cat('Transport') },
    { user: user._id, note: 'Petrol', amount: 2000, type: 'expense', date: new Date('2025-02-15'), category: cat('Transport') },

    // Expenses - Entertainment
    { user: user._id, note: 'Netflix Subscription', amount: 649, type: 'expense', date: new Date('2024-11-10'), category: cat('Entertainment') },
    { user: user._id, note: 'Movie Tickets', amount: 800, type: 'expense', date: new Date('2024-12-20'), category: cat('Entertainment') },
    { user: user._id, note: 'Netflix Subscription', amount: 649, type: 'expense', date: new Date('2025-01-10'), category: cat('Entertainment') },
    { user: user._id, note: 'Concert Tickets', amount: 2500, type: 'expense', date: new Date('2025-02-22'), category: cat('Entertainment') },

    // Expenses - Healthcare
    { user: user._id, note: 'Doctor Consultation', amount: 800, type: 'expense', date: new Date('2024-11-25'), category: cat('Healthcare') },
    { user: user._id, note: 'Medicine', amount: 450, type: 'expense', date: new Date('2024-12-18'), category: cat('Healthcare') },
    { user: user._id, note: 'Gym Membership', amount: 2000, type: 'expense', date: new Date('2025-01-05'), category: cat('Healthcare') },

    // Expenses - Education
    { user: user._id, note: 'Online Course', amount: 3000, type: 'expense', date: new Date('2024-11-12'), category: cat('Education') },
    { user: user._id, note: 'Books Purchase', amount: 1200, type: 'expense', date: new Date('2025-01-18'), category: cat('Education') },

    // Expenses - Clothes
    { user: user._id, note: 'Winter Jacket', amount: 3500, type: 'expense', date: new Date('2024-12-08'), category: cat('Clothes') },
    { user: user._id, note: 'Shoes', amount: 2200, type: 'expense', date: new Date('2025-02-05'), category: cat('Clothes') },

    // Expenses - Others
    { user: user._id, note: 'Electricity Bill', amount: 1800, type: 'expense', date: new Date('2024-11-30'), category: cat('Others') },
    { user: user._id, note: 'Internet Bill', amount: 999, type: 'expense', date: new Date('2024-12-30'), category: cat('Others') },
    { user: user._id, note: 'Mobile Recharge', amount: 399, type: 'expense', date: new Date('2025-01-30'), category: cat('Others') },
    { user: user._id, note: 'Electricity Bill', amount: 1600, type: 'expense', date: new Date('2025-02-28'), category: cat('Others') },
  ]);
  console.log('💰 Transactions created');
  await mongoose.disconnect();
  process.exit(0);
};

seed().catch(err => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});