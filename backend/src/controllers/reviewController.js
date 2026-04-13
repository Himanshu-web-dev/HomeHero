/**
 * ============================================
 * Review Controller
 * ============================================
 * Handles ratings and reviews
 */

const Review = require('../models/Review');
const Booking = require('../models/Booking');
const User = require('../models/User');
const Worker = require('../models/Worker');
const logger = require('../utils/logger');

// Create review
exports.createReview = async (req, res) => {
  try {
    const {
      bookingId,
      revieweeId,
      revieweeType,
      rating,
      title,
      comment,
      categories,
      images,
    } = req.body;

    // Check if booking exists
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: '❌ Booking not found',
      });
    }

    const review = new Review({
      bookingId,
      reviewerId: req.user.id,
      reviewerType: req.user.role || 'User',
      revieweeId,
      revieweeType,
      rating,
      title,
      comment,
      categories,
      images,
    });

    await review.save();

    // Update average rating for worker/user
    const allReviews = await Review.find({ revieweeId, revieweeType });
    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    if (revieweeType === 'Worker') {
      await Worker.findByIdAndUpdate(revieweeId, {
        averageRating: avgRating,
        totalReviews: allReviews.length,
      });
    } else {
      await User.findByIdAndUpdate(revieweeId, {
        averageRating: avgRating,
      });
    }

    logger.success('Review created', { reviewId: review._id });

    res.status(201).json({
      success: true,
      message: '✅ Review submitted',
      review,
    });
  } catch (error) {
    logger.error('Create review error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to create review',
      error: error.message,
    });
  }
};

// Get reviews
exports.getReviews = async (req, res) => {
  try {
    const { revieweeId, revieweeType, limit = 10, page = 1 } = req.query;
    const query = {};

    if (revieweeId) query.revieweeId = revieweeId;
    if (revieweeType) query.revieweeType = revieweeType;

    const skip = (page - 1) * limit;

    const [reviews, total] = await Promise.all([
      Review.find(query)
        .populate('reviewerId', 'name profileImage')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Review.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      message: '✅ Reviews retrieved',
      reviews,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    logger.error('Get reviews error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve reviews',
      error: error.message,
    });
  }
};
