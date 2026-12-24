const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const session = require('express-session');

dotenv.config();

const app = express();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker';

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

mongoose.connect(MONGO_URI).then(() => {
  console.log('✅ MongoDB Atlas connected');

  const { default: MongoStore } = require('connect-mongo');

  app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback_secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: MONGO_URI }),
    cookie: { httpOnly: true, secure: false, maxAge: 1000 * 60 * 60 * 24 * 7 }
  }));

  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/transactions', require('./routes/transactions'));
  app.use('/api/categories', require('./routes/categories'));

  app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

  app.use((err, req, res, next) => {
    res.status(500).json({ message: err.message });
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

}).catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  process.exit(1);
});