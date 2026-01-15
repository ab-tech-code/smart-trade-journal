// Handles trade fetching, storage, and manual insertion

const Trade = require('../models/Trade');
const User = require('../models/User');
const { decrypt } = require('../utils/crypto');
const exchangeFactory = require('../utils/exchangeFactory');

// Fetch trades from exchange and save new ones
exports.syncTrades = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    let newTrades = 0;

    for (const ex of user.exchanges) {
      const handler = exchangeFactory.getHandler(ex.exchangeName);
      if (!handler) continue;

      const trades = await handler.fetchTrades({
        apiKey: decrypt(ex.apiKey),
        secretKey: decrypt(ex.secretKey),
        passphrase: ex.passphrase ? decrypt(ex.passphrase) : null,
      });

      for (const t of trades) {
        const exists = await Trade.findOne({
          userId: user._id,
          externalId: t.externalId,
        });

        if (!exists) {
          await Trade.create({
            userId: user._id,
            exchange: ex.exchangeName,
            ...t,
          });
          newTrades++;
        }
      }
    }

    res.json({ message: 'Sync complete', newTrades });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Trade sync failed' });
  }
};

// Get all trades for user
exports.getTrades = async (req, res) => {
  const trades = await Trade.find({ userId: req.user.id }).sort({ entryTime: -1 });
  res.json(trades);
};

// Manual trade entry
exports.addManualTrade = async (req, res) => {
  try {
    const trade = await Trade.create({
      userId: req.user.id,
      exchange: 'manual',
      ...req.body,
    });
    res.json(trade);
  } catch (err) {
    res.status(400).json({ msg: 'Invalid trade data' });
  }
};
