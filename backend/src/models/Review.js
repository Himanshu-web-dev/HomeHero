/**
 * ============================================
 * Review Model
 * ============================================
 * Stores user and worker reviews/ratings
 */

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  // Booking Reference
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true,
  },

  // Reviewer Info
  reviewerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  reviewerType: {
    type: String,
    enum: ['User', 'Worker'],
    required: true,
  },

  // Reviewee Info
  revieweeId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  revieweeType: {
    type: String,
    enum: ['User', 'Worker'],
    required: true,
  },

  // Rating & Review
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  title: {
    type: String,
    maxlength: 50,
  },
  comment: {
    type: String,
    maxlength: 1000,
  },

  // Categories (for workers)
  categories: {
    cleanliness: Number,
    professionalism: Number,
    punctuality: Number,
    communication: Number,
    workQuality: Number,
  },

  // Media
  images: [String],
  videos: [String],

  // Status
  isVerified: {
    type: Boolean,
    default: false,
  },
  isHelpful: {
    type: Number,
    default: 0,
  },
  isReported: {
    type: Boolean,
    default: false,
  },
  reportReason: String,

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

// Index
reviewSchema.index({ bookingId: 1 });
reviewSchema.index({ revieweeId: 1, revieweeType: 1 });

module.exports = mongoose.model('Review', reviewSchema);
