/**
 * ============================================
 * Global Error Handler Middleware
 * ============================================
 * Centralized error handling
 */

const errorMiddleware = (error, req, res, next) => {
  // Log error
  console.error('❌ Error:', {
    message: error.message,
    status: error.status || 500,
    path: req.path,
    timestamp: new Date().toISOString(),
  });

  // MongoDB Validation Error
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map(e => e.message);
    return res.status(400).json({
      success: false,
      message: '❌ Validation Error',
      errors: messages,
    });
  }

  // MongoDB Duplicate Key Error
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    return res.status(400).json({
      success: false,
      message: `❌ ${field} already exists`,
    });
  }

  // JWT Errors
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: '❌ Invalid token',
    });
  }

  // Custom Error
  if (error.status) {
    return res.status(error.status).json({
      success: false,
      message: error.message,
    });
  }

  // Default Error
  res.status(500).json({
    success: false,
    message: '❌ Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined,
  });
};

module.exports = errorMiddleware;
