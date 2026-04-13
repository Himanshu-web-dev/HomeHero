/**
 * ============================================
 * Location Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/nearby', locationController.getNearbyWorkers);
router.post('/route', locationController.calculateRoute);

// Protected Routes
router.use(authMiddleware);
router.post('/update', locationController.updateWorkerLocation);

module.exports = router;
