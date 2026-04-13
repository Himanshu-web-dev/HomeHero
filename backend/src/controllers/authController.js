/**
 * ============================================
 * Authentication Controller
 * ============================================
 * Handles user/worker sign up, login, and auth
 */

const User = require('../models/User');
const Worker = require('../models/Worker');
const { generateToken } = require('../utils/generateToken');
const { validateEmail, validatePhone } = require('../utils/helpers');
const logger = require('../utils/logger');

// User Sign Up
exports.userSignup = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Validation
    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: '❌ All fields are required',
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: '❌ Invalid email format',
      });
    }

    if (!validatePhone(phone)) {
      return res.status(400).json({
        success: false,
        message: '❌ Phone must be 10 digits',
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: '❌ Email or phone already registered',
      });
    }

    // Create user
    const user = new User({ name, email, phone, password });
    await user.save();

    // Generate token
    const token = generateToken({
      id: user._id,
      email: user.email,
      role: 'user',
    });

    logger.success('User signed up', { userId: user._id });

    res.status(201).json({
      success: true,
      message: '✅ Sign up successful',
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    logger.error('User signup error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Sign up failed',
      error: error.message,
    });
  }
};

// User Login
exports.userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: '❌ Email and password are required',
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '❌ Invalid email or password',
      });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: '❌ Invalid email or password',
      });
    }

    const token = generateToken({
      id: user._id,
      email: user.email,
      role: 'user',
    });

    user.lastLogin = new Date();
    await user.save();

    logger.success('User logged in', { userId: user._id });

    res.status(200).json({
      success: true,
      message: '✅ Login successful',
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    logger.error('User login error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Login failed',
      error: error.message,
    });
  }
};

// Worker Sign Up
exports.workerSignup = async (req, res) => {
  try {
    const { name, email, phone, password, specializations, experience } = req.body;

    if (!name || !email || !phone || !password || !specializations) {
      return res.status(400).json({
        success: false,
        message: '❌ All required fields must be provided',
      });
    }

    const existingWorker = await Worker.findOne({ $or: [{ email }, { phone }] });
    if (existingWorker) {
      return res.status(400).json({
        success: false,
        message: '❌ Email or phone already registered',
      });
    }

    const worker = new Worker({
      name,
      email,
      phone,
      password,
      specializations,
      experience,
    });

    await worker.save();

    const token = generateToken({
      id: worker._id,
      email: worker.email,
      role: 'worker',
    });

    logger.success('Worker signed up', { workerId: worker._id });

    res.status(201).json({
      success: true,
      message: '✅ Worker registration successful',
      token,
      worker: worker.toJSON(),
    });
  } catch (error) {
    logger.error('Worker signup error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Registration failed',
      error: error.message,
    });
  }
};

// Worker Login
exports.workerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: '❌ Email and password are required',
      });
    }

    const worker = await Worker.findOne({ email }).select('+password');
    if (!worker) {
      return res.status(401).json({
        success: false,
        message: '❌ Invalid email or password',
      });
    }

    const isPasswordValid = await worker.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: '❌ Invalid email or password',
      });
    }

    const token = generateToken({
      id: worker._id,
      email: worker.email,
      role: 'worker',
    });

    worker.lastActiveAt = new Date();
    await worker.save();

    logger.success('Worker logged in', { workerId: worker._id });

    res.status(200).json({
      success: true,
      message: '✅ Login successful',
      token,
      worker: worker.toJSON(),
    });
  } catch (error) {
    logger.error('Worker login error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Login failed',
      error: error.message,
    });
  }
};
