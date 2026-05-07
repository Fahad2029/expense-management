const budgetModel = require('../models/budget.model');

async function getBudgets(req, res) {
  try {
    const budgets = await budgetModel.listBudgets(req.user.id);
    return res.json({ budgets });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to fetch budgets' });
  }
}

async function createBudget(req, res) {
  const { category, limit } = req.body;
  if (!category || typeof limit !== 'number') {
    return res.status(400).json({ error: 'Category and limit are required' });
  }

  try {
    const budget = await budgetModel.createBudget(req.user.id, category, limit);
    return res.status(201).json({ budget });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to create budget' });
  }
}

module.exports = {
  getBudgets,
  createBudget,
};
