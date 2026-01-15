// backend/routes/exchange.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addExchange } = require('../controllers/exchangeController');

// POST /api/exchange/add  -- protected (user must be logged in)
router.post('/add', auth, addExchange);

module.exports = router;
