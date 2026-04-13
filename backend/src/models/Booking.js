/**
 * ============================================
 * Booking Model
 * ============================================
 * Stores service booking information
 */

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // Booking ID (Custom format: BH + timestamp)
  bookingId: {
    type: String,
    unique: true,
    default: () => 'BH' + Date.now(),
  },

  // User & Worker
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Worker',
  },
  
  // Service Details
  service: {
    type: String,
    enum: ['Plumbing', 'Electrical', 'Carpentry', 'Cleaning', 'Painting', 'Appliance Repair'],
    required: true,
  },
  description: String,
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium',
  },

  // Scheduling
  scheduledDate: {
    type: Date,
    required: true,
  },
  scheduledTime: String,
  timeSlot: {
    type: String,
    enum: ['Morning (6AM-12PM)', 'Afternoon (12PM-6PM)', 'Evening (6PM-12AM)'],
  },
  estimatedDuration: Number, // minutes

  // Location
  location: {
    street: String,
    city: String,
    state: String,
    postalCode: String,
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: [Number], // [longitude, latitude]
    },
  },

  // Price & Payment
  servicePrice: Number,
  taxAmount: Number,
  totalPrice: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number,
    default: 0,
  },
  finalPrice: Number,
  paymentMethod: String,
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
    default: 'Pending',
  },

  // Status
  status: {
    type: String,
    enum: ['Requested', 'Confirmed', 'Worker_Assigned', 'On_The_Way', 'In_Progress', 'Completed', 'Cancelled'],
    default: 'Requested',
  },
  cancellationReason: String,
  cancelledBy: {
    type: String,
    enum: ['User', 'Worker', 'Admin'],
  },

  // Tracking
  startedAt: Date,
  completedAt: Date,
  actualDuration: Number, // minutes

  // Rating & Review
  userRating: Number,
  userReview: String,
  workerRating: Number,
  workerReview: String,

  // Notes
  userNotes: String,
  workerNotes: String,
  adminNotes: String,

  // Contact Info
  customerName: String,
  customerPhone: String,
  customerEmail: String,

  // Metadata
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
bookingSchema.index({ userId: 1, createdAt: -1 });
bookingSchema.index({ workerId: 1, status: 1 });
bookingSchema.index({ 'location.coordinates': '2dsphere' });

module.exports = mongoose.model('Booking', bookingSchema);
