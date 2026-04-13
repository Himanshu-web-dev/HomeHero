/**
 * ============================================
 * Chat Model
 * ============================================
 * Stores chat messages between users and workers
 */

const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  // Chat Room/Conversation
  chatRoomId: {
    type: String,
    unique: true,
    default: () => 'CHAT' + Date.now(),
  },

  // Participants
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  senderType: {
    type: String,
    enum: ['User', 'Worker', 'Support'],
    required: true,
  },
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  receiverType: {
    type: String,
    enum: ['User', 'Worker', 'Support'],
    required: true,
  },

  // Message Content
  message: {
    type: String,
    required: true,
    maxlength: 5000,
  },
  messageType: {
    type: String,
    enum: ['Text', 'Image', 'File', 'Location', 'Document'],
    default: 'Text',
  },
  attachments: [{
    fileName: String,
    fileUrl: String,
    fileSize: Number,
  }],

  // Related Booking
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
  },

  // Status
  isRead: {
    type: Boolean,
    default: false,
  },
  readAt: Date,
  isDeleted: {
    type: Boolean,
    default: false,
  },
  isPinned: {
    type: Boolean,
    default: false,
  },

  // Reactions
  reactions: [{
    userId: mongoose.Schema.Types.ObjectId,
    emoji: String,
  }],

  // Metadata
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Index
chatSchema.index({ senderId: 1, receiverId: 1, createdAt: -1 });
chatSchema.index({ chatRoomId: 1 });
chatSchema.index({ bookingId: 1 });

module.exports = mongoose.model('Chat', chatSchema);
