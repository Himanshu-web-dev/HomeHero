/**
 * ============================================
 * Payment Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const authMiddleware = require('../middlewares/authMiddleware');

// Protected Routes
router.use(authMiddleware);

router.post('/', paymentController.processPayment);
router.get('/history', paymentController.getPaymentHistory);

module.exports = router;
