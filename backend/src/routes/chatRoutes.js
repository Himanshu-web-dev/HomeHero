/**
 * ============================================
 * Chat Routes
 * ============================================
 */

const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const authMiddleware = require('../middlewares/authMiddleware');

// Protected Routes
router.use(authMiddleware);

router.post('/', chatController.sendMessage);
router.get('/:receiverId', chatController.getChatHistory);

module.exports = router;
