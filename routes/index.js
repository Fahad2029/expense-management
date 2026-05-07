const express = require('express');
const authRoutes = require('./auth.routes');
const expenseRoutes = require('./expense.routes');
const invoiceRoutes = require('./invoice.routes');
const budgetRoutes = require('./budget.routes');
const subscriptionRoutes = require('./subscription.routes');
const { requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/expenses', expenseRoutes);
router.use('/invoices', invoiceRoutes);
router.use('/budgets', budgetRoutes);
router.use('/subscriptions', subscriptionRoutes);
router.get('/me', requireAuth, (req, res) => res.json({ user: req.user }));

module.exports = router;
