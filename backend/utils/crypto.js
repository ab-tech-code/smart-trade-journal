// backend/utils/crypto.js
// Utility for encrypting/decrypting API keys using AES-256-CBC.
// NOTE: ENCRYPTION_KEY is hex (64 chars for 32 bytes), IV is hex (32 chars for 16 bytes).

const crypto = require('crypto');

const KEY = Buffer.from(process.env.ENCRYPTION_KEY, 'hex'); // 32 bytes
const IV = Buffer.from(process.env.ENCRYPTION_IV, 'hex');   // 16 bytes
const ALGO = 'aes-256-cbc';

function encrypt(text) {
  const cipher = crypto.createCipheriv(ALGO, KEY, IV);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

function decrypt(hex) {
  const decipher = crypto.createDecipheriv(ALGO, KEY, IV);
  let decrypted = decipher.update(hex, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

module.exports = { encrypt, decrypt };
