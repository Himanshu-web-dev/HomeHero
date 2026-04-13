import React from 'react';
import { AppRoutes } from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { ChatProvider } from './context/ChatContext';
import { ChatbotUI } from './components/chatbot/ChatbotUI';
import './styles/index.css';

export default function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <ChatProvider>
          <AppRoutes />
          <ChatbotUI />
        </ChatProvider>
      </LocationProvider>
    </AuthProvider>
  );
}
