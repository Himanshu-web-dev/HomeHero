import { MainLayout } from '../layouts/MainLayout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ChatSupport() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, sender: 'support', text: '👋 Welcome to HomeHero Support! How can we help you?', time: '10:00 AM' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [loading, setLoading] = useState(false);

  const faqs = [
    { 
      q: '❓ How do I book a service?',
      a: 'Go to Services page, select a category, choose a professional based on ratings and reviews, select date/time, and complete payment. You\'ll get instant confirmation!'
    },
    { 
      q: '❓ Cancellation policy?',
      a: 'You can cancel for free up to 2 hours before the scheduled time. Cancellations within 2 hours will have a 50% charge.'
    },
    { 
      q: '❓ Payment methods?',
      a: 'We accept UPI, Credit/Debit Cards, Net Banking, Wallet, and Pay Later options for your convenience.'
    },
    { 
      q: '❓ How to rate a service?',
      a: 'After service completion, go to your bookings and click "Rate Now". Share your feedback to help us improve.'
    }
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMsg = {
      id: messages.length + 1,
      sender: 'user',
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, userMsg]);
    setInputValue('');
    setLoading(true);

    setTimeout(() => {
      const responses = [
        'Thanks for reaching out! How can I assist you further? 😊',
        'I\'m here to help! Feel free to ask any questions.',
        'Got it! Is there anything else I can help you with?',
        'That\'s great! Let me know if you need more assistance.',
      ];
      const randomResp = responses[Math.floor(Math.random() * responses.length)];
      
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'support',
        text: randomResp,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setLoading(false);
    }, 1000);
  };

  const handleFaqClick = (faq) => {
    setSelectedFaq(faq);
    const userMsg = {
      id: messages.length + 1,
      sender: 'user',
      text: faq.q,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setTimeout(() => {
      setMessages(prev => [...prev, userMsg, {
        id: prev.length + 2,
        sender: 'support',
        text: faq.a,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 300);
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-slate-900 pt-20 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-white mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">💬 Support Chat</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Chat */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800 rounded-lg border border-slate-700 flex flex-col h-96 shadow-xl">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-primary to-accent text-white rounded-br-none'
                          : 'bg-slate-700 text-slate-200 rounded-bl-none'
                      }`}>
                        <p className="font-semibold text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-white/70' : 'text-slate-400'}`}>{msg.time}</p>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-slate-700 text-slate-200 px-4 py-2 rounded-lg rounded-bl-none">
                        <div className="flex gap-2">
                          <span className="animate-bounce">●</span>
                          <span className="animate-bounce" style={{animationDelay: '0.2s'}}>●</span>
                          <span className="animate-bounce" style={{animationDelay: '0.4s'}}>●</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="border-t border-slate-700 p-4 flex gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:border-primary focus:outline-none"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || loading}
                    className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded font-bold hover:shadow-lg disabled:opacity-50"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>

            {/* FAQ Sidebar */}
            <aside>
              <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 sticky top-24">
                <h3 className="text-white font-bold mb-4">❓ Quick Questions</h3>
                <div className="space-y-2">
                  {faqs.map((faq) => (
                    <button
                      key={faq.q}
                      onClick={() => handleFaqClick(faq)}
                      className={`w-full text-left p-3 rounded-lg transition text-sm font-bold ${
                        selectedFaq === faq
                          ? 'bg-gradient-to-r from-primary to-accent text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      {faq.q}
                    </button>
                  ))}
                </div>

                {/* Support Options */}
                <div className="mt-6 pt-6 border-t border-slate-700">
                  <h4 className="text-white font-bold mb-3">📞 More Help</h4>
                  <div className="space-y-2">
                    <button className="w-full p-2 bg-slate-700 hover:bg-slate-600 text-white rounded text-sm font-bold">
                      📧 Email Support
                    </button>
                    <button className="w-full p-2 bg-slate-700 hover:bg-slate-600 text-white rounded text-sm font-bold">
                      📱 Call: +91 9876543210
                    </button>
                    <button 
                      onClick={() => navigate('/home')}
                      className="w-full p-2 bg-slate-700 hover:bg-slate-600 text-white rounded text-sm font-bold"
                    >
                      🏠 Back to Home
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
