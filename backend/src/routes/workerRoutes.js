/**
 * ============================================
 * Worker Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const workerController = require('../controllers/workerController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', workerController.getAvailableWorkers);
router.get('/:id', workerController.getWorkerProfile);

// Protected Routes
router.use(authMiddleware);
router.get('/profile', workerController.getWorkerProfile);
router.put('/profile', workerController.updateWorkerProfile);
router.get('/jobs', workerController.getWorkerJobs);
router.patch('/availability', workerController.setAvailability);
router.get('/stats', workerController.getWorkerStats);

module.exports = router;
