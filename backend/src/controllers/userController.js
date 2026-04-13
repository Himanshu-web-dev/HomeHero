/**
 * ============================================
 * User Controller
 * ============================================
 * Handles user profile, history, and operations
 */

const User = require('../models/User');
const Booking = require('../models/Booking');
const logger = require('../utils/logger');

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '❌ User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: '✅ Profile retrieved',
      user: user.toJSON(),
    });
  } catch (error) {
    logger.error('Get profile error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve profile',
      error: error.message,
    });
  }
};

// Update user profile
exports.updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address, profileImage, gender, dateOfBirth } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        phone,
        address,
        profileImage,
        gender,
        dateOfBirth,
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    );

    logger.success('User profile updated', { userId: req.user.id });

    res.status(200).json({
      success: true,
      message: '✅ Profile updated successfully',
      user: user.toJSON(),
    });
  } catch (error) {
    logger.error('Update profile error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to update profile',
      error: error.message,
    });
  }
};

// Get booking history
exports.getBookingHistory = async (req, res) => {
  try {
    const { status, limit = 10, page = 1 } = req.query;
    const query = { userId: req.user.id };
    
    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .populate('workerId', 'name profileImage specializations')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Booking.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      message: '✅ Booking history retrieved',
      bookings,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    logger.error('Get history error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve history',
      error: error.message,
    });
  }
};

// Get user stats
exports.getUserStats = async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments({ userId: req.user.id });
    const completedBookings = await Booking.countDocuments({
      userId: req.user.id,
      status: 'Completed',
    });
    const cancelledBookings = await Booking.countDocuments({
      userId: req.user.id,
      status: 'Cancelled',
    });

    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      message: '✅ Stats retrieved',
      stats: {
        totalBookings,
        completedBookings,
        cancelledBookings,
        averageRating: user.averageRating,
        walletBalance: user.walletBalance,
        creditScore: user.creditScore,
      },
    });
  } catch (error) {
    logger.error('Get stats error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve stats',
      error: error.message,
    });
  }
};

// Delete account
exports.deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;

    const user = await User.findById(req.user.id).select('+password');
    const isValid = await user.comparePassword(password);

    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: '❌ Invalid password',
      });
    }

    await User.findByIdAndDelete(req.user.id);
    logger.success('Account deleted', { userId: req.user.id });

    res.status(200).json({
      success: true,
      message: '✅ Account deleted',
    });
  } catch (error) {
    logger.error('Delete account error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to delete account',
      error: error.message,
    });
  }
};
