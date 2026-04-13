/**
 * ============================================
 * Validation Schemas
 * ============================================
 * Input validation for requests
 */

const { validateEmail, validatePhone } = require('./helpers');

const validateSignup = (data) => {
  const errors = [];

  if (!data.name || data.name.trim().length < 3) {
    errors.push('Name must be at least 3 characters');
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.push('Invalid email format');
  }

  if (!data.phone || !validatePhone(data.phone)) {
    errors.push('Phone must be 10 digits');
  }

  if (!data.password || data.password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

const validateBooking = (data) => {
  const errors = [];

  if (!data.service) {
    errors.push('Service is required');
  }

  if (!data.scheduledDate) {
    errors.push('Scheduled date is required');
  }

  if (!data.totalPrice || data.totalPrice < 0) {
    errors.push('Valid price is required');
  }

  if (!data.location) {
    errors.push('Location is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

const validatePayment = (data) => {
  const errors = [];

  if (!data.bookingId) {
    errors.push('Booking ID is required');
  }

  if (!data.amount || data.amount < 0) {
    errors.push('Valid amount is required');
  }

  if (!data.paymentMethod) {
    errors.push('Payment method is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

const validateReview = (data) => {
  const errors = [];

  if (!data.rating || data.rating < 1 || data.rating > 5) {
    errors.push('Rating must be between 1 and 5');
  }

  if (!data.comment || data.comment.trim().length < 10) {
    errors.push('Comment must be at least 10 characters');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = {
  validateSignup,
  validateBooking,
  validatePayment,
  validateReview,
};
