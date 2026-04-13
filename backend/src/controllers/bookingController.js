/**
 * ============================================
 * Booking Controller
 * ============================================
 * Handles booking creation, updates, and queries
 */

const Booking = require('../models/Booking');
const User = require('../models/User');
const Worker = require('../models/Worker');
const { generateBookingId } = require('../utils/helpers');
const logger = require('../utils/logger');

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const {
      service,
      description,
      scheduledDate,
      scheduledTime,
      location,
      totalPrice,
      customerName,
      customerPhone,
    } = req.body;

    if (!service || !scheduledDate || !totalPrice) {
      return res.status(400).json({
        success: false,
        message: '❌ Missing required fields',
      });
    }

    const booking = new Booking({
      bookingId: generateBookingId(),
      userId: req.user.id,
      service,
      description,
      scheduledDate: new Date(scheduledDate),
      scheduledTime,
      location,
      servicePrice: totalPrice,
      totalPrice,
      finalPrice: totalPrice,
      customerName: customerName || 'Guest',
      customerPhone,
      status: 'Requested',
      paymentStatus: 'Pending',
    });

    await booking.save();

    logger.success('Booking created', { bookingId: booking.bookingId, userId: req.user.id });

    res.status(201).json({
      success: true,
      message: '✅ Booking created successfully',
      booking,
    });
  } catch (error) {
    logger.error('Booking creation error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Booking creation failed',
      error: error.message,
    });
  }
};

// Get User Bookings
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate('workerId', 'name profileImage specializations averageRating')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: '✅ Bookings retrieved',
      bookings,
    });
  } catch (error) {
    logger.error('Get bookings error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve bookings',
      error: error.message,
    });
  }
};

// Get Booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('userId', 'name phone email')
      .populate('workerId', 'name phone profileImage specializations');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: '❌ Booking not found',
      });
    }

    res.status(200).json({
      success: true,
      message: '✅ Booking retrieved',
      booking,
    });
  } catch (error) {
    logger.error('Get booking error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve booking',
      error: error.message,
    });
  }
};

// Update Booking Status
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: '❌ Booking not found',
      });
    }

    logger.success('Booking status updated', { bookingId: booking.bookingId, status });

    res.status(200).json({
      success: true,
      message: '✅ Booking status updated',
      booking,
    });
  } catch (error) {
    logger.error('Update booking error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to update booking',
      error: error.message,
    });
  }
};

// Cancel Booking
exports.cancelBooking = async (req, res) => {
  try {
    const { reason } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        status: 'Cancelled',
        cancellationReason: reason,
        updatedAt: new Date(),
      },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: '❌ Booking not found',
      });
    }

    logger.success('Booking cancelled', { bookingId: booking.bookingId });

    res.status(200).json({
      success: true,
      message: '✅ Booking cancelled',
      booking,
    });
  } catch (error) {
    logger.error('Cancel booking error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to cancel booking',
      error: error.message,
    });
  }
};
