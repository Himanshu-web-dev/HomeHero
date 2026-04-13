/**
 * ============================================
 * Chat Socket Events (Real-Time)
 * ============================================
 * Handles real-time messaging
 */

const logger = require('../utils/logger');
const Chat = require('../models/Chat');

const chatSocket = (io, socket) => {
  // Join chat room
  socket.on('join_chat', (data) => {
    const { userId, receiverId } = data;
    const roomId = [userId, receiverId].sort().join('_');
    socket.join(roomId);
    logger.info('User joined chat room', { userId, receiverId, roomId });
  });

  // Send message (Real-time)
  socket.on('send_message', async (data) => {
    try {
      const { senderId, receiverId, message, messageType } = data;
      const roomId = [senderId, receiverId].sort().join('_');

      // Save to database
      const chat = new Chat({
        senderId,
        receiverId,
        message,
        messageType: messageType || 'Text',
      });
      await chat.save();

      // Emit to all users in room
      io.to(roomId).emit('receive_message', {
        ...chat.toObject(),
        timestamp: new Date(),
      });

      logger.info('Message sent', { senderId, receiverId });
    } catch (error) {
      logger.error('Send message error', { error: error.message });
      socket.emit('message_error', { error: 'Failed to send message' });
    }
  });

  // Mark message as read
  socket.on('mark_read', async (data) => {
    try {
      const { messageId } = data;
      await Chat.findByIdAndUpdate(messageId, { isRead: true, readAt: new Date() });
      logger.info('Message marked as read', { messageId });
    } catch (error) {
      logger.error('Mark read error', { error: error.message });
    }
  });

  // Typing indicator
  socket.on('typing', (data) => {
    const { senderId, receiverId } = data;
    const roomId = [senderId, receiverId].sort().join('_');
    socket.to(roomId).emit('user_typing', { senderId });
  });

  socket.on('stop_typing', (data) => {
    const { senderId, receiverId } = data;
    const roomId = [senderId, receiverId].sort().join('_');
    socket.to(roomId).emit('user_stopped_typing', { senderId });
  });

  // Disconnect
  socket.on('disconnect', () => {
    logger.info('User disconnected from chat', { socketId: socket.id });
  });
};

module.exports = chatSocket;
