/**
 * ============================================
 * Booking Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middlewares/authMiddleware');

// Protected Routes
router.use(authMiddleware);

router.post('/', bookingController.createBooking);
router.get('/', bookingController.getUserBookings);
router.get('/:id', bookingController.getBookingById);
router.patch('/:id/status', bookingController.updateBookingStatus);
router.delete('/:id', bookingController.cancelBooking);

module.exports = router;
