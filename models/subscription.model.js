const db = require('../db');

async function listSubscriptions(userId) {
  const { rows } = await db.query(
    'SELECT id, name, amount, billing_cycle, created_at FROM subscriptions WHERE user_id = $1 ORDER BY name',
    [userId]
  );
  return rows;
}

async function createSubscription(userId, name, amount, billing_cycle) {
  const { rows } = await db.query(
    'INSERT INTO subscriptions(user_id, name, amount, billing_cycle) VALUES ($1, $2, $3, $4) RETURNING id, name, amount, billing_cycle, created_at',
    [userId, name, amount, billing_cycle]
  );
  return rows[0];
}

module.exports = {
  listSubscriptions,
  createSubscription,
};
