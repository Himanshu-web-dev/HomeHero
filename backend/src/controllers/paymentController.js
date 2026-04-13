/**
 * ============================================
 * Payment Controller
 * ============================================
 * Handles payment processing
 */

const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const logger = require('../utils/logger');

// Process Payment (Demo Mode)
exports.processPayment = async (req, res) => {
  try {
    const { bookingId, amount, paymentMethod } = req.body;

    if (!bookingId || !amount || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: '❌ Missing required fields',
      });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: '❌ Booking not found',
      });
    }

    // Create payment record
    const payment = new Payment({
      paymentId: 'PAY' + Date.now(),
      bookingId,
      userId: req.user.id,
      amount,
      paymentMethod,
      finalAmount: amount,
      status: 'Successful',
      transactionId: 'TXN' + Date.now(),
      gatewayName: 'Demo',
    });

    await payment.save();

    // Update booking
    booking.paymentStatus = 'Paid';
    booking.status = 'Confirmed';
    await booking.save();

    logger.success('Payment processed', { paymentId: payment.paymentId, bookingId });

    res.status(201).json({
      success: true,
      message: '✅ Payment successful',
      payment,
    });
  } catch (error) {
    logger.error('Payment processing error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Payment failed',
      error: error.message,
    });
  }
};

// Get Payment History
exports.getPaymentHistory = async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: '✅ Payment history retrieved',
      payments,
    });
  } catch (error) {
    logger.error('Get payments error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve payments',
      error: error.message,
    });
  }
};
