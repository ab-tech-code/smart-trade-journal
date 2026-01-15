// backend/exchanges/bybit.js
// Bybit Unified Margin exchange handler

const axios = require('axios');
const crypto = require('crypto');

const BASE_URL = 'https://api.bybit.com';

// Create Bybit signature
function sign(params, secret) {
  const ordered = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');

  return crypto.createHmac('sha256', secret).update(ordered).digest('hex');
}

// Test API credentials
async function testConnection({ apiKey, secretKey }) {
  try {
    const params = {
      api_key: apiKey,
      timestamp: Date.now(),
    };
    params.sign = sign(params, secretKey);

    await axios.get(`${BASE_URL}/v5/account/wallet-balance`, { params });
    return true;
  } catch (err) {
    console.error('Bybit API test failed');
    return false;
  }
}

// Fetch trades
async function fetchTrades({ apiKey, secretKey }) {
  const params = {
    api_key: apiKey,
    timestamp: Date.now(),
    category: 'linear',
  };
  params.sign = sign(params, secretKey);

  const res = await axios.get(`${BASE_URL}/v5/execution/list`, { params });

  return res.data.result.list.map((t) => ({
    externalId: t.execId,
    pair: t.symbol,
    side: t.side.toLowerCase(),
    entryPrice: Number(t.execPrice),
    exitPrice: Number(t.execPrice),
    volume: Number(t.execQty),
    profit: Number(t.closedPnl || 0),
    entryTime: new Date(t.execTime),
    exitTime: new Date(t.execTime),
  }));
}

module.exports = { testConnection, fetchTrades };
