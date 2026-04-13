/**
 * ============================================
 * Location Controller
 * ============================================
 * Handles location and maps operations
 */

const Booking = require('../models/Booking');
const Worker = require('../models/Worker');
const { calculateDistance } = require('../utils/helpers');
const logger = require('../utils/logger');

// Get nearby workers
exports.getNearbyWorkers = async (req, res) => {
  try {
    const { latitude, longitude, specialization, maxDistance = 50 } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: '❌ Latitude and longitude are required',
      });
    }

    const query = {
      isActive: true,
      isVerified: true,
      'currentLocation.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [longitude, latitude],
          },
          $maxDistance: maxDistance * 1000, // Convert to meters
        },
      },
    };

    if (specialization) {
      query.specializations = specialization;
    }

    const workers = await Worker.find(query)
      .select('name profileImage specializations averageRating hourlyRate currentLocation')
      .limit(20);

    res.status(200).json({
      success: true,
      message: '✅ Nearby workers found',
      workers,
    });
  } catch (error) {
    logger.error('Get nearby workers error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to find workers',
      error: error.message,
    });
  }
};

// Update worker location
exports.updateWorkerLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: '❌ Latitude and longitude are required',
      });
    }

    const worker = await Worker.findByIdAndUpdate(
      req.user.id,
      {
        currentLocation: {
          type: 'Point',
          coordinates: [longitude, latitude],
        },
        lastActiveAt: new Date(),
      },
      { new: true }
    );

    logger.info('Worker location updated', { workerId: req.user.id });

    res.status(200).json({
      success: true,
      message: '✅ Location updated',
      worker,
    });
  } catch (error) {
    logger.error('Update location error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to update location',
      error: error.message,
    });
  }
};

// Calculate distance
exports.calculateRoute = async (req, res) => {
  try {
    const { fromLat, fromLon, toLat, toLon } = req.body;

    const distance = calculateDistance(fromLat, fromLon, toLat, toLon);
    const estimatedTime = Math.round((distance / 30) * 60); // Assuming 30 km/h average

    res.status(200).json({
      success: true,
      message: '✅ Route calculated',
      route: {
        distance: distance.toFixed(2),
        estimatedTimeMinutes: estimatedTime,
        estimatedFare: Math.round(distance * 10 + 50), // ₹10 per km + ₹50 base
      },
    });
  } catch (error) {
    logger.error('Calculate route error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to calculate route',
      error: error.message,
    });
  }
};
