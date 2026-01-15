// backend/exchanges/binance.js
// Binance Futures exchange handler
// Responsible for validating API keys and fetching user trades

const axios = require('axios');
const crypto = require('crypto');

const BASE_URL = 'https://fapi.binance.com';

// Helper: create Binance signature
function signQuery(query, secret) {
  return crypto
    .createHmac('sha256', secret)
    .update(query)
    .digest('hex');
}

// Test if API key is valid
async function testConnection({ apiKey, secretKey }) {
  try {
    const timestamp = Date.now();
    const query = `timestamp=${timestamp}`;
    const signature = signQuery(query, secretKey);

    await axios.get(`${BASE_URL}/fapi/v2/account?${query}&signature=${signature}`, {
      headers: { 'X-MBX-APIKEY': apiKey },
    });

    return true;
  } catch (err) {
    console.error('Binance API test failed');
    return false;
  }
}

// Fetch recent trades
async function fetchTrades({ apiKey, secretKey }) {
  const timestamp = Date.now();
  const query = `timestamp=${timestamp}`;
  const signature = signQuery(query, secretKey);

  const res = await axios.get(
    `${BASE_URL}/fapi/v1/userTrades?${query}&signature=${signature}`,
    { headers: { 'X-MBX-APIKEY': apiKey } }
  );

  // Normalize trades
  return res.data.map((t) => ({
    externalId: t.id.toString(),
    pair: t.symbol,
    side: t.side.toLowerCase(),
    entryPrice: Number(t.price),
    exitPrice: Number(t.price),
    volume: Number(t.qty),
    profit: Number(t.realizedPnl),
    entryTime: new Date(t.time),
    exitTime: new Date(t.time),
  }));
}

module.exports = { testConnection, fetchTrades };
