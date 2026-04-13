/**
 * ============================================
 * Helper Functions
 * ============================================
 * Common utility functions
 */

const validator = require('validator');

/**
 * Validate email format
 */
const validateEmail = (email) => {
  return validator.isEmail(email);
};

/**
 * Validate phone format (Indian 10-digit)
 */
const validatePhone = (phone) => {
  return /^[0-9]{10}$/.test(phone.toString());
};

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Generate unique booking ID
 */
const generateBookingId = () => {
  return 'BH' + Date.now();
};

/**
 * Format response
 */
const formatResponse = (success, message, data = null, statusCode = 200) => {
  return {
    success,
    message,
    data,
    statusCode,
  };
};

/**
 * Paginate array
 */
const paginate = (array, page = 1, limit = 10) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  return {
    data: array.slice(startIndex, endIndex),
    total: array.length,
    page,
    limit,
    pages: Math.ceil(array.length / limit),
  };
};

module.exports = {
  validateEmail,
  validatePhone,
  calculateDistance,
  generateBookingId,
  formatResponse,
  paginate,
};
