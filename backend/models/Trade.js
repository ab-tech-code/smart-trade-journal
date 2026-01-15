// backend/models/Trade.js
// Normalized trade model that stores trades in a unified format

const mongoose = require('mongoose');

const TradeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  exchange: { type: String, required: true }, // 'bybit', 'binance'
  externalId: { type: String }, // optional: exchange-specific trade id
  pair: { type: String, required: true },
  side: { type: String, enum: ['long', 'short', 'buy', 'sell'], required: true },
  entryPrice: { type: Number, required: true },
  exitPrice: { type: Number },
  profit: { type: Number }, // positive or negative (in quote currency or pct)
  volume: { type: Number },
  timeframe: { type: String },
  strategyTag: { type: String },
  notes: { type: String },
  screenshotUrl: { type: String },
  entryTime: { type: Date },
  exitTime: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Trade', TradeSchema);
