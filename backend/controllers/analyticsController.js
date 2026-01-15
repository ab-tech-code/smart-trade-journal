// Handles analytics API endpoints

const Trade = require('../models/Trade');
const { calculateAnalytics } = require('../services/analyticsService');

exports.getOverview = async (req, res) => {
  try {
    const trades = await Trade.find({ userId: req.user.id });
    const analytics = calculateAnalytics(trades);

    res.json(analytics);
  } catch (err) {
    res.status(500).json({ msg: 'Analytics error' });
  }
};
