const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const { getBudgets, createBudget } = require('../controllers/budget.controller');

const router = express.Router();

router.get('/', requireAuth, getBudgets);
router.post('/', requireAuth, createBudget);

module.exports = router;
