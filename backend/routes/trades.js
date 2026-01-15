const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  syncTrades,
  getTrades,
  addManualTrade,
} = require('../controllers/tradeController');

// Sync exchange trades
router.post('/sync', auth, syncTrades);

// Get all trades
router.get('/', auth, getTrades);

// Add manual trade
router.post('/manual', auth, addManualTrade);

module.exports = router;
