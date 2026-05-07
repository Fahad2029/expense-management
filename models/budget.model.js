const db = require('../db');

async function listBudgets(userId) {
  const { rows } = await db.query(
    'SELECT id, category, limit, created_at FROM budgets WHERE user_id = $1 ORDER BY category',
    [userId]
  );
  return rows;
}

async function createBudget(userId, category, limit) {
  const { rows } = await db.query(
    'INSERT INTO budgets(user_id, category, limit) VALUES ($1, $2, $3) RETURNING id, category, limit, created_at',
    [userId, category, limit]
  );
  return rows[0];
}

module.exports = {
  listBudgets,
  createBudget,
};
