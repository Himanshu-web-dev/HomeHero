/**
 * ============================================
 * Live Tracking Socket Events (Real-Time 🔥)
 * ============================================
 * Handles real-time location tracking for workers
 */

const logger = require('../utils/logger');
const { calculateDistance } = require('../utils/helpers');
const Booking = require('../models/Booking');

const trackingSocket = (io, socket) => {
  // Worker joins tracking room
  socket.on('start_tracking', (data) => {
    try {
      const { bookingId, workerId } = data;
      const roomId = `booking_${bookingId}`;
      socket.join(roomId);
      
      io.to(roomId).emit('worker_started_tracking', {
        bookingId,
        workerId,
        message: '🚗 Worker is on the way',
        timestamp: new Date(),
      });

      logger.success('Tracking started', { bookingId, workerId });
    } catch (error) {
      logger.error('Start tracking error', { error: error.message });
    }
  });

  // Update worker location in real-time
  socket.on('update_location', (data) => {
    try {
      const { bookingId, latitude, longitude, accuracy } = data;
      const roomId = `booking_${bookingId}`;

      io.to(roomId).emit('location_updated', {
        latitude,
        longitude,
        accuracy,
        timestamp: new Date(),
      });

      logger.info('Location updated', { bookingId, lat: latitude, lon: longitude });
    } catch (error) {
      logger.error('Update location error', { error: error.message });
    }
  });

  // Calculate ETA
  socket.on('calculate_eta', (data) => {
    try {
      const { bookingId, workerLat, workerLon, destinationLat, destinationLon } = data;
      const roomId = `booking_${bookingId}`;

      // Simple distance calculation
      const distance = calculateDistance(workerLat, workerLon, destinationLat, destinationLon);
      const speed = 30; // km/h average speed
      const eta = Math.round((distance / speed) * 60); // minutes

      io.to(roomId).emit('eta_updated', {
        distance: distance.toFixed(2),
        etaMinutes: eta,
        timestamp: new Date(),
      });

      logger.info('ETA calculated', { bookingId, distance, eta });
    } catch (error) {
      logger.error('Calculate ETA error', { error: error.message });
    }
  });

  // Update booking status
  socket.on('update_booking_status', async (data) => {
    try {
      const { bookingId, status } = data;
      const roomId = `booking_${bookingId}`;

      // Update in database
      await Booking.findByIdAndUpdate(bookingId, { status, updatedAt: new Date() });

      io.to(roomId).emit('booking_status_changed', {
        status,
        message: `📍 Status: ${status}`,
        timestamp: new Date(),
      });

      logger.success('Booking status updated', { bookingId, status });
    } catch (error) {
      logger.error('Update status error', { error: error.message });
    }
  });

  // Worker arrived
  socket.on('worker_arrived', (data) => {
    try {
      const { bookingId } = data;
      const roomId = `booking_${bookingId}`;

      io.to(roomId).emit('worker_arrived', {
        bookingId,
        message: '👷 Worker has arrived!',
        timestamp: new Date(),
      });

      logger.success('Worker arrived', { bookingId });
    } catch (error) {
      logger.error('Worker arrived error', { error: error.message });
    }
  });

  // Work in progress
  socket.on('work_in_progress', (data) => {
    try {
      const { bookingId } = data;
      const roomId = `booking_${bookingId}`;

      io.to(roomId).emit('work_started', {
        bookingId,
        message: '🔨 Work in progress...',
        timestamp: new Date(),
      });

      logger.success('Work started', { bookingId });
    } catch (error) {
      logger.error('Work in progress error', { error: error.message });
    }
  });

  // Work completed
  socket.on('work_completed', (data) => {
    try {
      const { bookingId } = data;
      const roomId = `booking_${bookingId}`;

      io.to(roomId).emit('work_finished', {
        bookingId,
        message: '✅ Work completed!',
        timestamp: new Date(),
      });

      logger.success('Work completed', { bookingId });
    } catch (error) {
      logger.error('Work completed error', { error: error.message });
    }
  });

  // Leave tracking room
  socket.on('stop_tracking', (data) => {
    try {
      const { bookingId } = data;
      const roomId = `booking_${bookingId}`;
      socket.leave(roomId);
      
      logger.info('Tracking stopped', { bookingId });
    } catch (error) {
      logger.error('Stop tracking error', { error: error.message });
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    logger.info('Tracking client disconnected', { socketId: socket.id });
  });
};

module.exports = trackingSocket;
