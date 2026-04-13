/**
 * ============================================
 * Logger Utility
 * ============================================
 * Centralized logging system
 */

const fs = require('fs');
const path = require('path');
const config = require('../config/env');

class Logger {
  constructor() {
    this.logDir = path.dirname(config.logFile);
    this.logFile = config.logFile;
    
    // Create log directory if not exists
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  log(level, message, data = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      data,
    };

    // Console log
    const colors = {
      info: '\x1b[36m',    // Cyan
      warn: '\x1b[33m',    // Yellow
      error: '\x1b[31m',   // Red
      success: '\x1b[32m', // Green
      reset: '\x1b[0m',
    };

    console.log(
      `${colors[level] || colors.info}[${timestamp}][${level.toUpperCase()}]${colors.reset} ${message}`,
      Object.keys(data).length > 0 ? data : ''
    );

    // File log
    fs.appendFileSync(
      this.logFile,
      JSON.stringify(logEntry) + '\n'
    );
  }

  info(message, data) {
    this.log('info', message, data);
  }

  warn(message, data) {
    this.log('warn', message, data);
  }

  error(message, data) {
    this.log('error', message, data);
  }

  success(message, data) {
    this.log('success', message, data);
  }
}

module.exports = new Logger();
