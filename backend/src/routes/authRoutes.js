/**
 * ============================================
 * Authentication Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// User Routes
router.post('/user/signup', authController.userSignup);
router.post('/user/login', authController.userLogin);

// Worker Routes
router.post('/worker/signup', authController.workerSignup);
router.post('/worker/login', authController.workerLogin);

module.exports = router;
