/**
 * ============================================
 * Environment Variables Configuration
 * ============================================
 * Centralized configuration management
 */

require('dotenv').config();

const config = {
  // Server
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  apiUrl: process.env.API_URL || 'http://localhost:5000',

  // Database
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/homehero',
  dbName: process.env.DB_NAME || 'homehero',

  // JWT & Security
  jwtSecret: process.env.JWT_SECRET || 'development_secret_key',
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 10,

  // CORS
  corsOrigin: (process.env.CORS_ORIGIN || 'http://localhost:3004').split(','),

  // Socket.IO
  socketMaxConnections: parseInt(process.env.SOCKET_MAX_CONNECTIONS) || 5000,

  // File Uploads
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880, // 5MB
  allowedExtensions: (process.env.ALLOWED_EXTENSIONS || 'jpg,jpeg,png,pdf').split(','),

  // Payment
  paymentGateway: process.env.PAYMENT_GATEWAY || 'demo',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID,
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET,

  // Maps
  googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
  maxTrackingDistance: parseInt(process.env.MAX_TRACKING_DISTANCE) || 50000,

  // Email
  smtpHost: process.env.SMTP_HOST,
  smtpPort: parseInt(process.env.SMTP_PORT) || 587,
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS,

  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',
  logFile: process.env.LOG_FILE || 'logs/app.log',

  // Validation
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
};

// Validate critical environment variables
if (config.isProduction) {
  if (!config.jwtSecret || config.jwtSecret === 'development_secret_key') {
    throw new Error('JWT_SECRET must be set in production!');
  }
}

module.exports = config;
