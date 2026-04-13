/**
 * ============================================
 * CORS Configuration
 * ============================================
 * Handles cross-origin requests from frontend
 */

const cors = require('cors');
const config = require('./env');

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || config.corsOrigin.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('❌ Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: true,
  maxAge: 86400, // 24 hours
};

const corsMW = cors(corsOptions);

module.exports = corsMW;
