// backend/utils/exchangeFactory.js
// Returns the exchange handler for a given exchange name

const bybit = require('../exchanges/bybit');
const binance = require('../exchanges/binance');

module.exports = {
  getHandler(name) {
    const n = name.toLowerCase();
    if (n === 'bybit') return bybit;
    if (n === 'binance') return binance;
    return null;
  },
};
