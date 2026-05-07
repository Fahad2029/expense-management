const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const { getExpenses, createExpense } = require('../controllers/expense.controller');

const router = express.Router();

router.get('/', requireAuth, getExpenses);
router.post('/', requireAuth, createExpense);

module.exports = router;
