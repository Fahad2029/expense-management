const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const { getSubscriptions, createSubscription } = require('../controllers/subscription.controller');

const router = express.Router();

router.get('/', requireAuth, getSubscriptions);
router.post('/', requireAuth, createSubscription);

module.exports = router;
