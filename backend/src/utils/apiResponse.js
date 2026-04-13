/**
 * ============================================
 * Request/Response Formatter
 * ============================================
 * Standardizes API responses
 */

class ApiResponse {
  constructor(statusCode, data, message = 'Success') {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

const sendResponse = (res, statusCode, data, message) => {
  res.status(statusCode).json(new ApiResponse(statusCode, data, message));
};

const sendError = (res, statusCode, message) => {
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
};

module.exports = {
  ApiResponse,
  ApiError,
  sendResponse,
  sendError,
};
