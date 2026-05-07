const db = require('../db');

async function findByEmail(email) {
  const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
  return rows[0];
}

async function findById(id) {
  const { rows } = await db.query('SELECT id, name, email FROM users WHERE id = $1', [id]);
  return rows[0];
}

async function createUser(name, email, passwordHash) {
  const { rows } = await db.query(
    'INSERT INTO users(name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
    [name, email.toLowerCase(), passwordHash]
  );
  return rows[0];
}

module.exports = {
  findByEmail,
  findById,
  createUser,
};
