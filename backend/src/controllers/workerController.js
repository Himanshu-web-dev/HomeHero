/**
 * ============================================
 * Worker Controller
 * ============================================
 * Handles worker profile and operations
 */

const Worker = require('../models/Worker');
const Booking = require('../models/Booking');
const logger = require('../utils/logger');

// Get worker profile
exports.getWorkerProfile = async (req, res) => {
  try {
    const worker = await Worker.findById(req.user.id || req.params.id);
    if (!worker) {
      return res.status(404).json({
        success: false,
        message: '❌ Worker not found',
      });
    }

    res.status(200).json({
      success: true,
      message: '✅ Profile retrieved',
      worker: worker.toJSON(),
    });
  } catch (error) {
    logger.error('Get worker profile error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve profile',
      error: error.message,
    });
  }
};

// Update worker profile
exports.updateWorkerProfile = async (req, res) => {
  try {
    const { name, bio, profileImage, specializations, experience, hourlyRate, certifications } = req.body;

    const worker = await Worker.findByIdAndUpdate(
      req.user.id,
      {
        name,
        bio,
        profileImage,
        specializations,
        experience,
        hourlyRate,
        certifications,
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    );

    logger.success('Worker profile updated', { workerId: req.user.id });

    res.status(200).json({
      success: true,
      message: '✅ Profile updated',
      worker: worker.toJSON(),
    });
  } catch (error) {
    logger.error('Update worker profile error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to update profile',
      error: error.message,
    });
  }
};

// Get available workers
exports.getAvailableWorkers = async (req, res) => {
  try {
    const { specialization, city, limit = 20 } = req.query;
    const query = { isActive: true, isVerified: true };

    if (specialization) {
      query.specializations = specialization;
    }
    if (city) {
      query['address.city'] = city;
    }

    const workers = await Worker.find(query)
      .select('name profileImage specializations averageRating totalReviews hourlyRate address')
      .limit(parseInt(limit))
      .sort({ averageRating: -1 });

    res.status(200).json({
      success: true,
      message: '✅ Workers retrieved',
      workers,
    });
  } catch (error) {
    logger.error('Get workers error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve workers',
      error: error.message,
    });
  }
};

// Get worker jobs
exports.getWorkerJobs = async (req, res) => {
  try {
    const jobs = await Booking.find({ workerId: req.user.id })
      .populate('userId', 'name phone profileImage')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: '✅ Jobs retrieved',
      jobs,
    });
  } catch (error) {
    logger.error('Get jobs error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve jobs',
      error: error.message,
    });
  }
};

// Update availability
exports.setAvailability = async (req, res) => {
  try {
    const { status } = req.body; // Available, Busy, Offline

    const worker = await Worker.findByIdAndUpdate(
      req.user.id,
      { availabilityStatus: status, isOnline: status === 'Offline' ? false : true },
      { new: true }
    );

    logger.success('Availability updated', { workerId: req.user.id, status });

    res.status(200).json({
      success: true,
      message: '✅ Availability updated',
      worker: worker.toJSON(),
    });
  } catch (error) {
    logger.error('Set availability error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to update availability',
      error: error.message,
    });
  }
};

// Get worker stats
exports.getWorkerStats = async (req, res) => {
  try {
    const worker = await Worker.findById(req.user.id);
    
    res.status(200).json({
      success: true,
      message: '✅ Stats retrieved',
      stats: {
        totalJobs: worker.totalJobs,
        completedJobs: worker.completedJobs,
        cancelledJobs: worker.cancelledJobs,
        averageRating: worker.averageRating,
        totalReviews: worker.totalReviews,
        isVerified: worker.isVerified,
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
