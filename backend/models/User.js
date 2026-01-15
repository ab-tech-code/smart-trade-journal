// backend/models/User.js
// User schema stores email, hashed password, and optionally encrypted API keys

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // hashed password
  exchanges: [
    {
      exchangeName: { type: String }, // e.g., 'bybit', 'binance'
      apiKey: { type: String },       // encrypted
      secretKey: { type: String },    // encrypted
      passphrase: { type: String },   // some exchanges need it (encrypted)
      createdAt: { type: Date, default: Date.now },
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', UserSchema);
