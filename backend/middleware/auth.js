const User = require('../models/User');

const protect = async (req, res, next) => {
  if (!req.session?.userId) {
    return res.status(401).json({ message: 'Not authenticated. Please log in.' });
  }
  try {
    req.user = await User.findById(req.session.userId);
    if (!req.user) {
      return res.status(401).json({ message: 'User not found.' });
    }
    next();
  } catch (err) {
    res.status(500).json({ message: 'Server error during auth check.' });
  }
};

module.exports = { protect };
