// Automatically sync trades for all users every X minutes

const cron = require('node-cron');
const User = require('../models/User');
const Trade = require('../models/Trade');
const exchangeFactory = require('../utils/exchangeFactory');
const { decrypt } = require('../utils/crypto');

// Run every 15 minutes
cron.schedule('*/15 * * * *', async () => {
  console.log('🔄 Running trade sync job');

  const users = await User.find({ 'exchanges.0': { $exists: true } });

  for (const user of users) {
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
        }
      }
    }
  }
});
