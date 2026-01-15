// backend/controllers/exchangeController.js
// Allows users to store encrypted API keys and test connection

const User = require('../models/User');
const { encrypt, decrypt } = require('../utils/crypto');
const exchangeFactory = require('../utils/exchangeFactory'); // selects handler per exchange

exports.addExchange = async (req, res) => {
  try {
    const userId = req.user.id;
    const { exchangeName, apiKey, secretKey, passphrase } = req.body;

    if (!exchangeName || !apiKey || !secretKey) {
      return res.status(400).json({ msg: 'Provide exchangeName, apiKey, and secretKey' });
    }

    // Test connection using exchange handler
    const handler = exchangeFactory.getHandler(exchangeName);
    if (!handler) return res.status(400).json({ msg: 'Unsupported exchange' });

    // Check credentials validity (handler should implement testConnection)
    const isValid = await handler.testConnection({ apiKey, secretKey, passphrase });
    if (!isValid) return res.status(400).json({ msg: 'Failed to validate keys' });

    // Encrypt
    const encApi = encrypt(apiKey);
    const encSecret = encrypt(secretKey);
    const encPass = passphrase ? encrypt(passphrase) : undefined;

    const user = await User.findById(userId);
    user.exchanges.push({
      exchangeName,
      apiKey: encApi,
      secretKey: encSecret,
      passphrase: encPass,
    });
    await user.save();

    res.json({ msg: 'Exchange added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
