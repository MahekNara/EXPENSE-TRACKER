const Transaction = require('../models/Transaction');

// @desc  Get all transactions for user
// @route GET /api/transactions
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id })
      .populate('category', 'name icon color')
      .sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Add transaction
// @route POST /api/transactions
exports.addTransaction = async (req, res) => {
  const { note, amount, type, date, category } = req.body;
  try {
    const transaction = await Transaction.create({
      user: req.user._id,
      note,
      amount,
      type,
      date,
      category
    });
    const populated = await transaction.populate('category', 'name icon color');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Update transaction
// @route PUT /api/transactions/:id
exports.updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

    const { note, amount, type, date, category } = req.body;
    transaction.note = note ?? transaction.note;
    transaction.amount = amount ?? transaction.amount;
    transaction.type = type ?? transaction.type;
    transaction.date = date ?? transaction.date;
    transaction.category = category ?? transaction.category;

    await transaction.save();
    const populated = await transaction.populate('category', 'name icon color');
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Delete transaction
// @route DELETE /api/transactions/:id
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Get dashboard stats
// @route GET /api/transactions/stats
exports.getStats = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).populate('category', 'name icon color');

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    // Category breakdown for expenses
    const expenseByCategory = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      const catName = t.category?.name || 'Others';
      expenseByCategory[catName] = (expenseByCategory[catName] || 0) + t.amount;
    });

    // Category breakdown for income
    const incomeByCategory = {};
    transactions.filter(t => t.type === 'income').forEach(t => {
      const catName = t.category?.name || 'Others';
      incomeByCategory[catName] = (incomeByCategory[catName] || 0) + t.amount;
    });

    // Most spent & least income category
    const mostSpentCategory = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
    const leastIncomeCategory = Object.entries(incomeByCategory).sort((a, b) => a[1] - b[1])[0]?.[0] || 'N/A';

    // Monthly data for charts (last 12 months)
    const monthlyData = {};
    transactions.forEach(t => {
      const key = new Date(t.date).toISOString().slice(0, 7); // YYYY-MM
      if (!monthlyData[key]) monthlyData[key] = { income: 0, expense: 0, balance: 0 };
      monthlyData[key][t.type] += t.amount;
    });

    // Compute running balance
    const sortedMonths = Object.keys(monthlyData).sort();
    let runningBalance = 0;
    const balanceOverTime = sortedMonths.map(month => {
      runningBalance += monthlyData[month].income - monthlyData[month].expense;
      return { month, balance: runningBalance, income: monthlyData[month].income, expense: monthlyData[month].expense };
    });

    res.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      mostSpentCategory,
      leastIncomeCategory,
      expenseByCategory,
      incomeByCategory,
      balanceOverTime
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
