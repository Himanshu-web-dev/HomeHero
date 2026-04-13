/**
 * ============================================
 * Payment Model
 * ============================================
 * Stores payment transaction records
 */

const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  // Payment ID
  paymentId: {
    type: String,
    unique: true,
    default: () => 'PAY' + Date.now(),
  },

  // References
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  // Amount
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'INR',
  },
  tax: Number,
  discount: Number,
  finalAmount: Number,

  // Payment Method
  paymentMethod: {
    type: String,
    enum: ['UPI', 'Card', 'NetBanking', 'Wallet', 'Cash'],
    required: true,
  },

  // Payment Gateway Response
  gatewayName: String, // Razorpay, PayPal, etc
  transactionId: String,
  referenceNumber: String,
  
  // Status
  status: {
    type: String,
    enum: ['Pending', 'Processing', 'Successful', 'Failed', 'Cancelled'],
    default: 'Pending',
  },
  failureReason: String,

  // Details
  description: String,
  notes: String,
  receipt: String,

  // Refund
  isRefunded: {
    type: Boolean,
    default: false,
  },
  refundAmount: Number,
  refundDate: Date,
  refundReason: String,

  // Metadata
  ipAddress: String,
  userAgent: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Index for fast queries
paymentSchema.index({ userId: 1, createdAt: -1 });
paymentSchema.index({ bookingId: 1 });
paymentSchema.index({ status: 1 });

module.exports = mongoose.model('Payment', paymentSchema);
