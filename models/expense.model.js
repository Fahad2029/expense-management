const db = require('../db');

async function listExpenses(userId) {
  const { rows } = await db.query(
    'SELECT id, amount, category, date, notes, created_at FROM expenses WHERE user_id = $1 ORDER BY date DESC',
    [userId]
  );
  return rows;
}

async function createExpense(userId, amount, category, date, notes) {
  const { rows } = await db.query(
    'INSERT INTO expenses(user_id, amount, category, date, notes) VALUES ($1, $2, $3, $4, $5) RETURNING id, amount, category, date, notes, created_at',
    [userId, amount, category, date, notes || null]
  );
  return rows[0];
}

module.exports = {
  listExpenses,
  createExpense,
};
