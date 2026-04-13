# 🏠 HomeHero Backend API

Professional home services platform backend with real-time tracking, instant booking, and live chat support.

## 📊 Project Structure

```
backend/
├── src/
│   ├── config/              # Configuration files
│   │   ├── db.js           # MongoDB connection
│   │   ├── env.js          # Environment variables
│   │   └── cors.js         # CORS configuration
│   │
│   ├── controllers/         # Business logic
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   ├── paymentController.js
│   │   ├── chatController.js
│   │   └── userController.js
│   │
│   ├── models/             # MongoDB schemas
│   │   ├── User.js
│   │   ├── Worker.js
│   │   ├── Booking.js
│   │   ├── Payment.js
│   │   ├── Review.js
│   │   └── Chat.js
│   │
│   ├── routes/             # API endpoints
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── chatRoutes.js
│   │
│   ├── middlewares/        # Express middlewares
│   │   ├── authMiddleware.js      # JWT verification
│   │   ├── errorMiddleware.js     # Error handling
│   │   └── roleMiddleware.js      # Role-based access
│   │
│   ├── services/           # Business services
│   │   ├── authService.js
│   │   ├── bookingService.js
│   │   ├── paymentService.js
│   │   └── mapService.js
│   │
│   ├── sockets/            # Real-time features
│   │   ├── chatSocket.js         # Real-time messaging
│   │   └── trackingSocket.js     # Live tracking
│   │
│   ├── utils/              # Utilities
│   │   ├── generateToken.js      # JWT utilities
│   │   ├── logger.js             # Logging
│   │   └── helpers.js            # Helper functions
│   │
│   ├── app.js              # Express app setup
│   └── server.js           # Server entry point
│
├── uploads/                # Profile images & documents
├── .env                    # Environment variables
├── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone & Navigate**
```bash
cd backend
npm install
```

2. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with your credentials
```

3. **Start Server**
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Server will be available at `http://localhost:5000`

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/user/signup       # User registration
POST   /api/auth/user/login        # User login
POST   /api/auth/worker/signup     # Worker registration
POST   /api/auth/worker/login      # Worker login
```

### Bookings
```
POST   /api/bookings               # Create booking
GET    /api/bookings               # Get user bookings
GET    /api/bookings/:id           # Get booking details
PATCH  /api/bookings/:id/status    # Update status
DELETE /api/bookings/:id           # Cancel booking
```

### Payments
```
POST   /api/payments               # Process payment
GET    /api/payments/history       # Payment history
```

### Chat
```
POST   /api/chat                   # Send message
GET    /api/chat/:receiverId       # Get chat history
```

## 🔥 Real-Time Events (Socket.IO)

### Chat Events
```javascript
// Emit
socket.emit('send_message', { senderId, receiverId, message })
socket.emit('typing', { senderId, receiverId })
socket.emit('mark_read', { messageId })

// Listen
socket.on('receive_message', (data) => {})
socket.on('user_typing', (data) => {})
```

### Live Tracking Events
```javascript
// Emit
socket.emit('start_tracking', { bookingId, workerId })
socket.emit('update_location', { bookingId, latitude, longitude })
socket.emit('calculate_eta', { bookingId, ... })
socket.emit('worker_arrived', { bookingId })
socket.emit('work_completed', { bookingId })

// Listen
socket.on('location_updated', (data) => {})
socket.on('eta_updated', (data) => {})
socket.on('booking_status_changed', (data) => {})
```

## 🔐 Security

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - BCrypt with salt rounds
- **CORS Protection** - Whitelist allowed origins
- **Input Validation** - Comprehensive field validation
- **Environment Variables** - Secrets management

## 💾 Database Models

### User Model
- Personal info (name, email, phone)
- Address & coordinates
- Wallet & credits
- Booking history

### Worker Model
- Specializations & experience
- Certifications & documents
- Location tracking
- Performance metrics (ratings, reviews)
- Bank details for payments

### Booking Model
- Service details
- Scheduling information
- Location & pricing
- Payment status
- Real-time tracking data

### Payment Model
- Transaction records
- Payment gateway integration
- Refund handling
- Receipt generation

### Chat Model
- Message content
- Attachments support
- Read status
- Reactions & pins

## 🛠️ Technologies

- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **Socket.IO** - Real-time communication
- **JWT** - Authentication
- **BCrypt** - Password hashing
- **Multer** - File uploads
- **Validator** - Input validation

## 📝 Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/homehero

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:3004

# Payment
PAYMENT_GATEWAY=demo

# Google Maps (Optional)
GOOGLE_MAPS_API_KEY=your_api_key
```

## 📚 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "✅ Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "❌ Error message",
  "errors": [ /* validation errors if any */ ]
}
```

## 🧪 Testing

```bash
# Run tests
npm test

# With coverage
npm test -- --coverage
```

## 📦 Deployment

### Heroku
```bash
heroku create homehero-api
git push heroku main
```

### Docker
```bash
docker build -t homehero-api .
docker run -p 5000:5000 homehero-api
```

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 👥 Team

- **Lead Developer** - HomeHero Team
- **Database** - MongoDB
- **Infrastructure** - Node.js + Express

## 📞 Support

For issues and support:
- Email: support@homehero.com
- WhatsApp: +91-XXXXXXXXXX
- GitHub Issues: [Issues Page](https://github.com/homehero/backend/issues)

---

**Made with ❤️ by HomeHero Team**
