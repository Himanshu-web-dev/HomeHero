import { MainLayout } from '../layouts/MainLayout';
import { useState, useEffect } from 'react';
import { Button } from '../components/common/Button';

export default function Tracking() {
  const [tracking, setTracking] = useState({
    status: 'arriving',
    distance: 2.5,
    eta: 8,
    lat: 28.6139,
    lng: 77.209,
    workerLat: 28.5921,
    workerLng: 77.201,
  });

  const [callActive, setCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [newMessageAlert, setNewMessageAlert] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'worker', text: 'Hi! I am on my way. ETA 8 minutes', time: '2:30 PM' },
    { id: 2, sender: 'user', text: 'Thanks! What\'s your location?', time: '2:31 PM' },
    { id: 3, sender: 'worker', text: 'Currently at New Delhi Railway Station. 2.5 km away', time: '2:35 PM' },
  ]);

  // Call Duration Timer
  useEffect(() => {
    let interval;
    if (callActive) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callActive]);

  // Simulate live tracking updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTracking(prev => {
        const newDistance = Math.max(0, prev.distance - 0.1);
        const newEta = Math.max(0, Math.ceil(newDistance * 3));
        let newStatus = 'heading';
        if (newDistance < 0.5) newStatus = 'arriving';
        else if (newDistance < 1) newStatus = 'nearby';
        
        return {
          ...prev,
          distance: Number.parseFloat(newDistance.toFixed(2)),
          eta: newEta,
          status: newStatus,
          workerLat: prev.workerLat + 0.00008,
          workerLng: prev.workerLng + 0.00008,
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Auto-receive messages from worker
  useEffect(() => {
    const workerMessages = [
      "I'm getting close now!",
      "Just 5 minutes away",
      "I can see your building",
      "Arriving now!",
    ];
    
    const randomInterval = Math.random() * 5000 + 5000;
    const timer = setTimeout(() => {
      if (Math.random() > 0.5) {
        const randomMsg = workerMessages[Math.floor(Math.random() * workerMessages.length)];
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          sender: 'worker',
          text: randomMsg,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        setNewMessageAlert(true);
        setTimeout(() => setNewMessageAlert(false), 2000);
      }
    }, randomInterval);

    return () => clearTimeout(timer);
  }, [messages]);

  const statusColors = {
    arriving: 'bg-red-500',
    nearby: 'bg-yellow-500',
    heading: 'bg-blue-500',
  };

  const statusText = {
    arriving: '🚨 Arriving Soon',
    nearby: '⚠️ Nearby',
    heading: '🚗 Heading to You',
  };

  const formatCallTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'user',
        text: messageInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setMessageInput('');
      
      // Auto-reply after delay
      setTimeout(() => {
        const replies = [
          "Got it! See you soon",
          "Okay, almost there",
          "Perfect! I'm on my way",
          "See you in a moment",
          "Thank you! Arriving shortly"
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          sender: 'worker',
          text: randomReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        setNewMessageAlert(true);
        setTimeout(() => setNewMessageAlert(false), 2000);
      }, 1000);
    }
  };

  const handleCall = () => {
    setCallActive(!callActive);
    if (!callActive) {
      setCallDuration(0);
    }
  };

  const shareLocation = () => {
    const text = `📍 My Location: ${tracking.lat.toFixed(4)}, ${tracking.lng.toFixed(4)}`;
    if (navigator.share) {
      navigator.share({
        title: 'My Service Location',
        text: text,
      }).catch(err => console.log('Error sharing:', err));
    } else {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'user',
        text: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-black mb-2 text-white">
            Track Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Professional</span>
          </h1>
          <p className="text-gray-300 text-lg font-semibold">Real-time GPS tracking and live communication</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left: Map & Distance Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Interactive Map with Google Maps */}
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 shadow-2xl overflow-hidden h-96 relative">
              <iframe
                title="Professional Live Location Map"
                width="100%"
                height="100%"
                style={{ border: 'none' }}
                loading="lazy"
                allowFullScreen=""
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7013.67!2d${tracking.lng}!3d${tracking.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce612c5555555%3A0x1a1a1a1a1a1a1a1a!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1712953200000`}
              ></iframe>

              {/* Live Location Badge - User */}
              <div className="absolute top-4 left-4 bg-gradient-to-r from-accent/95 to-secondary/95 px-6 py-3 rounded-full backdrop-blur-sm border-2 border-white shadow-lg z-10 animate-pulse">
                <div className="flex items-center gap-2">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="text-white font-black text-xs">YOUR LOCATION</p>
                    <p className="text-white font-bold text-xs">{tracking.lat.toFixed(4)}, {tracking.lng.toFixed(4)}</p>
                  </div>
                </div>
              </div>

              {/* Live Distance Badge */}
              <div className="absolute top-4 right-4 bg-gradient-to-r from-primary/95 to-accent/95 px-6 py-3 rounded-full backdrop-blur-sm border-2 border-white shadow-lg z-10">
                <div className="flex items-center gap-2">
                  <span className="text-2xl animate-pulse">🚗</span>
                  <div>
                    <p className="text-white font-black text-sm">Professional Distance</p>
                    <p className="text-yellow-200 font-bold">{tracking.distance} km • ETA {tracking.eta} min</p>
                  </div>
                </div>
              </div>

              {/* Worker Location Badge */}
              <div className="absolute bottom-4 left-4 bg-gradient-to-r from-yellow-500/95 to-orange-500/95 px-6 py-3 rounded-full backdrop-blur-sm border-2 border-white shadow-lg z-10 animate-bounce">
                <div className="flex items-center gap-2">
                  <span className="text-xl">👨‍🔧</span>
                  <div>
                    <p className="text-white font-black text-xs">PROFESSIONAL LOCATION</p>
                    <p className="text-white font-bold text-xs">{tracking.workerLat.toFixed(4)}, {tracking.workerLng.toFixed(4)}</p>
                  </div>
                </div>
              </div>

              {/* Location Status */}
              <div className="absolute bottom-4 right-4 bg-gradient-to-r from-green-500/95 to-emerald-500/95 px-4 py-2 rounded-full backdrop-blur-sm border-2 border-white shadow-lg z-10 flex items-center gap-2">
                <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                <p className="text-white font-bold text-sm">Live Tracking Active</p>
              </div>
            </div>

            {/* Location Info Card */}
            <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border-2 border-blue-500/50 rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <p className="text-gray-300 text-sm font-semibold">
                  📍 <strong>Your Location:</strong> {tracking.lat.toFixed(4)}, {tracking.lng.toFixed(4)}<br/>
                  <strong>Professional:</strong> {tracking.workerLat.toFixed(4)}, {tracking.workerLng.toFixed(4)}
                </p>
                <div className="flex gap-2">
                  <a href={`https://www.google.com/maps/search/${tracking.lat},${tracking.lng}`} target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-accent px-4 py-2 rounded-lg font-bold text-white text-sm transition">
                    📍 View Map
                  </a>
                  <button onClick={shareLocation} className="bg-secondary hover:bg-yellow-400 px-4 py-2 rounded-lg font-bold text-white text-sm transition">
                    📤 Share
                  </button>
                </div>
              </div>
            </div>

            {/* Distance & ETA Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 shadow-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {/* Distance */}
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-6 border border-primary/50 backdrop-blur-sm">
                  <p className="text-gray-300 text-sm font-bold mb-2">DISTANCE</p>
                  <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-1">{tracking.distance}</p>
                  <p className="text-gray-400 text-xs font-semibold">km away</p>
                </div>

                {/* ETA */}
                <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl p-6 border border-accent/50 backdrop-blur-sm">
                  <p className="text-gray-300 text-sm font-bold mb-2">ESTIMATED ARRIVAL</p>
                  <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary mb-1">{tracking.eta}</p>
                  <p className="text-gray-400 text-xs font-semibold">minutes</p>
                </div>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 shadow-2xl p-8">
              <h3 className="text-xl font-black text-white mb-6">Journey Status</h3>
              <div className="space-y-4">
                {[
                  { step: 1, label: 'Professional Accepted', completed: true },
                  { step: 2, label: 'On the Way', completed: tracking.distance < 2.5 },
                  { step: 3, label: 'Arriving Soon', completed: tracking.distance < 1 },
                  { step: 4, label: 'Service Started', completed: false }
                ].map((item) => (
                  <div key={`status-${item.step}`} className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-white border-2 ${
                      item.completed 
                        ? 'bg-gradient-to-r from-primary to-accent border-primary' 
                        : 'bg-slate-700 border-slate-600'
                    }`}>
                      {item.completed ? '✓' : item.step}
                    </div>
                    <p className={`font-bold ${item.completed ? 'text-primary' : 'text-gray-400'}`}>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Worker Card & Actions */}
          <div className="space-y-6">
            {/* Worker Profile Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 shadow-2xl overflow-hidden hover:border-primary transition-all">
              {/* Status Badge */}
              <div className={`${statusColors[tracking.status]} px-4 py-3 text-center text-white font-black text-sm`}>
                {statusText[tracking.status]}
              </div>

              {/* Profile Content */}
              <div className="p-8">
                {/* Avatar */}
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-5xl mx-auto shadow-lg border-4 border-primary/50 rotate3d">
                    👨‍🔧
                  </div>
                </div>

                {/* Worker Info */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-black text-white mb-2">Rajesh Singh</h3>
                  <p className="text-primary font-bold">Plumbing Professional</p>
                  <div className="flex items-center justify-center gap-2 mt-3">
                    <span className="text-yellow-400 font-black">4.9★</span>
                    <span className="text-gray-400 text-sm font-semibold">(342 reviews)</span>
                  </div>
                  <p className="text-green-400 text-sm font-bold mt-2">🟢 Online & Active</p>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="bg-slate-700/50 rounded-xl p-3 border border-slate-600">
                    <p className="text-gray-400 text-xs font-bold mb-1">EXPERIENCE</p>
                    <p className="text-white font-bold">8 Years</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-xl p-3 border border-slate-600">
                    <p className="text-gray-400 text-xs font-bold mb-1">RATING</p>
                    <p className="text-white font-bold">⭐ 4.9/5.0 Rating</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-xl p-3 border border-slate-600">
                    <p className="text-gray-400 text-xs font-bold mb-1">DISTANCE</p>
                    <p className="text-white font-bold">📍 {tracking.distance} km away</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button 
                    onClick={handleCall}
                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                      callActive 
                        ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/50 animate-pulse' 
                        : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg'
                    }`}
                  >
                    {callActive ? `📞 Call Active (${formatCallTime(callDuration)})` : '☎️ Call Professional'}
                  </Button>
                  <Button 
                    onClick={() => setChatOpen(!chatOpen)}
                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                      newMessageAlert
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg animate-pulse'
                        : 'bg-slate-700 hover:bg-slate-600 text-white border-2 border-slate-600'
                    }`}
                  >
                    💬 {messages.length} Messages {newMessageAlert && '🔔'}
                  </Button>
                </div>
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-3xl border-2 border-yellow-500/30 shadow-2xl p-6">
              <h4 className="text-lg font-black text-yellow-300 mb-4">⚠️ Safety Tips</h4>
              <ul className="space-y-2 text-sm text-gray-300 font-semibold">
                <li>✓ Verify professional ID before service</li>
                <li>✓ Keep your door locked until verification</li>
                <li>✓ Share location with trusted contacts</li>
                <li>✓ Payment only after service completion</li>
              </ul>
            </div>

            {/* Live Updates */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 shadow-2xl p-6">
              <h4 className="text-lg font-black text-white mb-4">📡 Live Updates</h4>
              <div className="space-y-2 text-sm">
                <div className="bg-slate-700/50 rounded-xl p-3 border-l-4 border-primary">
                  <p className="text-gray-300 font-semibold">Just updated now</p>
                  <p className="text-gray-400 text-xs mt-1">Professional is {tracking.distance} km away</p>
                </div>
                <div className="bg-slate-700/50 rounded-xl p-3 border-l-4 border-primary/50">
                  <p className="text-gray-300 font-semibold">Status: {statusText[tracking.status]}</p>
                  <p className="text-gray-400 text-xs mt-1">ETA {tracking.eta} minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Modal */}
        {chatOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 shadow-2xl max-w-md w-full mx-4 max-h-96 flex flex-col">
              <div className="bg-gradient-to-r from-primary to-accent px-6 py-4 flex items-center justify-between rounded-t-2xl">
                <div>
                  <h3 className="text-white font-black">Chat with Rajesh</h3>
                  <p className="text-xs text-white/80">Online</p>
                </div>
                <button onClick={() => setChatOpen(false)} className="text-white text-2xl hover:scale-125 transition">✕</button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs rounded-2xl px-4 py-3 ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-primary to-accent text-white'
                        : 'bg-slate-700 text-gray-200'
                    }`}>
                      <p className="text-sm font-semibold">{msg.text}</p>
                      <p className={`text-xs opacity-70 mt-1 ${msg.sender === 'user' ? 'text-white/70' : 'text-gray-400'}`}>{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-700 p-4 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSendMessage();
                    }
                  }}
                  className="flex-1 bg-slate-700 border border-slate-600 rounded-xl px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                />
                <button onClick={handleSendMessage} className="bg-gradient-to-r from-primary to-accent px-4 py-2 rounded-xl font-bold text-white hover:shadow-lg transition">
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes rotate3d {
          from { transform: perspective(1000px) rotateY(0deg); }
          to { transform: perspective(1000px) rotateY(360deg); }
        }
        .rotate3d {
          animation: rotate3d 4s linear infinite;
        }
      `}</style>
    </MainLayout>
  );
}
