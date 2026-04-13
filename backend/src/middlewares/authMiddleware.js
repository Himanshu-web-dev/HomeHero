/**
 * ============================================
 * Authentication Middleware
 * ============================================
 * Verifies JWT tokens and protects routes
 */

const jwt = require('jsonwebtoken');
const config = require('../config/env');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: '❌ No authorization token provided',
      });
    }

    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: '❌ Token has expired',
      });
    }
    return res.status(401).json({
      success: false,
      message: '❌ Invalid or malformed token',
    });
  }
};

module.exports = authMiddleware;
