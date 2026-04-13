/**
 * ============================================
 * Booking Service
 * ============================================
 * Business logic for bookings
 */

const Booking = require('../models/Booking');
const { generateBookingId } = require('../utils/helpers');

class BookingService {
  async createBooking(userId, data) {
    const { service, scheduledDate, totalPrice, location } = data;

    const booking = new Booking({
      bookingId: generateBookingId(),
      userId,
      service,
      scheduledDate: new Date(scheduledDate),
      totalPrice,
      location,
      status: 'Requested',
      paymentStatus: 'Pending',
      ...data,
    });

    await booking.save();
    return booking;
  }

  async getUserBookings(userId, filters = {}) {
    const query = { userId };
    
    if (filters.status) {
      query.status = filters.status;
    }

    return await Booking.find(query)
      .populate('workerId', 'name profileImage specializations')
      .sort({ createdAt: -1 });
  }

  async getBookingById(bookingId) {
    return await Booking.findById(bookingId)
      .populate('userId', 'name phone')
      .populate('workerId', 'name phone profileImage');
  }

  async updateBookingStatus(bookingId, status) {
    return await Booking.findByIdAndUpdate(
      bookingId,
      { status, updatedAt: new Date() },
      { new: true }
    );
  }

  async cancelBooking(bookingId, reason) {
    return await Booking.findByIdAndUpdate(
      bookingId,
      {
        status: 'Cancelled',
        cancellationReason: reason,
        updatedAt: new Date(),
      },
      { new: true }
    );
  }
}

module.exports = new BookingService();
