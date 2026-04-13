/**
 * ============================================
 * Payment Service
 * ============================================
 * Business logic for payments
 */

const Payment = require('../models/Payment');
const Booking = require('../models/Booking');

class PaymentService {
  async processPayment(userId, bookingId, amount, paymentMethod) {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    const payment = new Payment({
      paymentId: 'PAY' + Date.now(),
      bookingId,
      userId,
      amount,
      paymentMethod,
      finalAmount: amount,
      status: 'Successful', // Demo mode
      transactionId: 'TXN' + Date.now(),
      gatewayName: 'Demo',
    });

    await payment.save();

    // Update booking
    booking.paymentStatus = 'Paid';
    booking.status = 'Confirmed';
    await booking.save();

    return payment;
  }

  async getPaymentHistory(userId) {
    return await Payment.find({ userId })
      .populate('bookingId', 'service scheduledDate totalPrice')
      .sort({ createdAt: -1 });
  }

  async refundPayment(paymentId, reason) {
    const payment = await Payment.findByIdAndUpdate(
      paymentId,
      {
        isRefunded: true,
        refundReason: reason,
        refundDate: new Date(),
        status: 'Refunded',
      },
      { new: true }
    );

    return payment;
  }
}

module.exports = new PaymentService();
