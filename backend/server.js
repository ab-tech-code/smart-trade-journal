// backend/server.js
// App entry point: loads env, connects DB, sets up middleware and routes

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('./jobs/tradeSyncJob');

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // parse JSON body

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/exchange', require('./routes/exchange')); // to create
// add /api/trades later
app.use('/api/trades', require('./routes/trades'));
app.use('/api/analytics', require('./routes/analytics'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
