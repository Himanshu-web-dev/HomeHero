/**
 * ============================================
 * User Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// Protected Routes
router.use(authMiddleware);

router.get('/profile', userController.getUserProfile);
router.put('/profile', userController.updateUserProfile);
router.get('/history', userController.getBookingHistory);
router.get('/stats', userController.getUserStats);
router.delete('/account', userController.deleteAccount);

module.exports = router;
