const subscriptionModel = require('../models/subscription.model');

async function getSubscriptions(req, res) {
  try {
    const subscriptions = await subscriptionModel.listSubscriptions(req.user.id);
    return res.json({ subscriptions });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to fetch subscriptions' });
  }
}

async function createSubscription(req, res) {
  const { name, amount, billing_cycle } = req.body;
  if (!name || !amount || !billing_cycle) {
    return res.status(400).json({ error: 'Name, amount, and billing_cycle are required' });
  }

  try {
    const subscription = await subscriptionModel.createSubscription(req.user.id, name, amount, billing_cycle);
    return res.status(201).json({ subscription });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to create subscription' });
  }
}

module.exports = {
  getSubscriptions,
  createSubscription,
};
