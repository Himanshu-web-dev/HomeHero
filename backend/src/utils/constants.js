/**
 * ============================================
 * Constants
 * ============================================
 * Shared constants across the application
 */

const BOOKING_STATUSES = {
  REQUESTED: 'Requested',
  CONFIRMED: 'Confirmed',
  WORKER_ASSIGNED: 'Worker_Assigned',
  ON_THE_WAY: 'On_The_Way',
  IN_PROGRESS: 'In_Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const PAYMENT_STATUSES = {
  PENDING: 'Pending',
  PAID: 'Paid',
  FAILED: 'Failed',
  REFUNDED: 'Refunded',
};

const WORKER_STATUSES = {
  AVAILABLE: 'Available',
  BUSY: 'Busy',
  OFFLINE: 'Offline',
};

const SERVICES = [
  'Plumbing',
  'Electrical',
  'Carpentry',
  'Cleaning',
  'Painting',
  'Appliance Repair',
];

const PRIORITY_LEVELS = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent',
};

const TIME_SLOTS = [
  'Morning (6AM-12PM)',
  'Afternoon (12PM-6PM)',
  'Evening (6PM-12AM)',
];

const PAYMENT_METHODS = {
  UPI: 'UPI',
  CARD: 'Card',
  NETBANKING: 'NetBanking',
  WALLET: 'Wallet',
  CASH: 'Cash',
};

const USER_ROLES = {
  USER: 'user',
  WORKER: 'worker',
  ADMIN: 'admin',
};

const RATING_CATEGORIES = {
  CLEANLINESS: 'cleanliness',
  PROFESSIONALISM: 'professionalism',
  PUNCTUALITY: 'punctuality',
  COMMUNICATION: 'communication',
  WORK_QUALITY: 'workQuality',
};

const SUCCESS_MESSAGES = {
  SIGNUP_SUCCESS: '✅ Sign up successful',
  LOGIN_SUCCESS: '✅ Login successful',
  BOOKING_CREATED: '✅ Booking created',
  PAYMENT_SUCCESS: '✅ Payment successful',
  UPDATE_SUCCESS: '✅ Updated successfully',
};

const ERROR_MESSAGES = {
  INVALID_EMAIL: '❌ Invalid email format',
  INVALID_PHONE: '❌ Phone must be 10 digits',
  INVALID_PASSWORD: '❌ Invalid password',
  USER_EXISTS: '❌ User already exists',
  USER_NOT_FOUND: '❌ User not found',
  BOOKING_NOT_FOUND: '❌ Booking not found',
  UNAUTHORIZED: '❌ Unauthorized access',
  SERVER_ERROR: '❌ Internal server error',
};

module.exports = {
  BOOKING_STATUSES,
  PAYMENT_STATUSES,
  WORKER_STATUSES,
  SERVICES,
  PRIORITY_LEVELS,
  TIME_SLOTS,
  PAYMENT_METHODS,
  USER_ROLES,
  RATING_CATEGORIES,
  SUCCESS_MESSAGES,
  ERROR_MESSAGES,
};
