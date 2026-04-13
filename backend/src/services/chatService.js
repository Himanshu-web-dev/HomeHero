/**
 * ============================================
 * Chat Service
 * ============================================
 * Business logic for chat
 */

const Chat = require('../models/Chat');

class ChatService {
  async sendMessage(senderId, receiverId, message, messageType = 'Text') {
    const chat = new Chat({
      senderId,
      receiverId,
      message,
      messageType,
    });

    await chat.save();
    return chat;
  }

  async getChatHistory(userId1, userId2) {
    return await Chat.find({
      $or: [
        { senderId: userId1, receiverId: userId2 },
        { senderId: userId2, receiverId: userId1 },
      ],
    }).sort({ createdAt: 1 });
  }

  async markAsRead(messageId) {
    return await Chat.findByIdAndUpdate(
      messageId,
      { isRead: true, readAt: new Date() },
      { new: true }
    );
  }

  async deleteMessage(messageId) {
    return await Chat.findByIdAndUpdate(
      messageId,
      { isDeleted: true },
      { new: true }
    );
  }
}

module.exports = new ChatService();
