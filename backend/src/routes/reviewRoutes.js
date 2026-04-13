/**
 * ============================================
 * Review Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', reviewController.getReviews);

// Protected Routes
router.use(authMiddleware);
router.post('/', reviewController.createReview);

module.exports = router;
