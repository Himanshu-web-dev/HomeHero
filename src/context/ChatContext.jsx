import React, { createContext, useState, useCallback, useMemo } from 'react';

export const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const sendMessage = useCallback(async (message) => {
    setLoading(true);
    try {
      // Add user message
      setMessages((prev) => [...prev, { type: 'user', content: message }]);

      // TODO: Call chatService.sendMessage(message)
      // For now, mock response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { type: 'bot', content: 'I am here to help! How can I assist you?' },
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to send message:', error);
      setLoading(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const value = useMemo(() => ({ messages, loading, isOpen, sendMessage, clearMessages, setIsOpen }), [messages, loading, isOpen, sendMessage, clearMessages]);

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}
