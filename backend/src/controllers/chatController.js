/**
 * ============================================
 * Chat Controller
 * ============================================
 * Handles chat messages
 */

const Chat = require('../models/Chat');
const logger = require('../utils/logger');

// Send Message
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, message, messageType, bookingId } = req.body;

    if (!receiverId || !message) {
      return res.status(400).json({
        success: false,
        message: '❌ Receiver and message are required',
      });
    }

    const chat = new Chat({
      senderId: req.user.id,
      receiverId,
      message,
      messageType: messageType || 'Text',
      bookingId,
    });

    await chat.save();

    logger.success('Message sent', { chatId: chat._id });

    res.status(201).json({
      success: true,
      message: '✅ Message sent',
      chat,
    });
  } catch (error) {
    logger.error('Send message error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to send message',
      error: error.message,
    });
  }
};

// Get Chat History
exports.getChatHistory = async (req, res) => {
  try {
    const { receiverId } = req.params;

    const chats = await Chat.find({
      $or: [
        { senderId: req.user.id, receiverId },
        { senderId: receiverId, receiverId: req.user.id },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      message: '✅ Chat history retrieved',
      chats,
    });
  } catch (error) {
    logger.error('Get chat error', { error: error.message });
    res.status(500).json({
      success: false,
      message: '❌ Failed to retrieve chat',
      error: error.message,
    });
  }
};
