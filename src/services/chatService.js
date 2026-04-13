// Chat service for AI chatbot
import api from './api';

export const chatService = {
  // Send message to chatbot
  sendMessage: (message) =>
    api.post('/chat/message', { message }),

  // Get chat history
  getChatHistory: (limit = 50) =>
    api.get('/chat/history', { params: { limit } }),

  // Clear chat history
  clearHistory: () =>
    api.delete('/chat/history'),

  // Get suggested questions
  getSuggestedQuestions: () =>
    api.get('/chat/suggestions'),
};
