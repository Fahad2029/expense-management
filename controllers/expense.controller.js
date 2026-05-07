const expenseModel = require('../models/expense.model');

async function getExpenses(req, res) {
  try {
    const expenses = await expenseModel.listExpenses(req.user.id);
    return res.json({ expenses });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to fetch expenses' });
  }
}

async function createExpense(req, res) {
  const { amount, category, date, notes } = req.body;
  if (!amount || !category || !date) {
    return res.status(400).json({ error: 'Amount, category, and date are required' });
  }

  try {
    const expense = await expenseModel.createExpense(req.user.id, amount, category, date, notes);
    return res.status(201).json({ expense });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to create expense' });
  }
}

module.exports = {
  getExpenses,
  createExpense,
};
