# 🏗️ Backend Architecture & Project Structure

Complete guide to HomeHero Backend architecture and design patterns

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React/Vite)                    │
│              http://localhost:3004                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP Requests
                       │ Socket.IO Connection
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  Backend (Express.js)                       │
│              http://localhost:5000                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  API Routes (/api/auth, /bookings, /payments, etc.) │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Socket.IO Events (Real-time Chat & Tracking)  🔥   │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ Database Queries
                       ▼
┌─────────────────────────────────────────────────────────────┐
│            MongoDB Database (NoSQL)                         │
│   Collections: users, workers, bookings, payments, etc.     │
└─────────────────────────────────────────────────────────────┘
```

## 📁 Directory Structure

```
backend/
│
├── src/
│   │
│   ├── config/                    # Configuration files
│   │   ├── db.js                 # MongoDB connection
│   │   ├── env.js                # Environment variables
│   │   └── cors.js               # CORS configuration
│   │
│   ├── models/                    # MongoDB Schemas
│   │   ├── User.js               # Customer model
│   │   ├── Worker.js             # Service provider model
│   │   ├── Booking.js            # Service booking model
│   │   ├── Payment.js            # Payment transaction model
│   │   ├── Review.js             # Rating/review model
│   │   └── Chat.js               # Message model
│   │
│   ├── controllers/               # Business Logic
│   │   ├── authController.js     # Authentication handlers
│   │   ├── userController.js     # User profile handlers
│   │   ├── workerController.js   # Worker handlers
│   │   ├── bookingController.js  # Booking handlers
│   │   ├── paymentController.js  # Payment handlers
│   │   ├── chatController.js     # Chat handlers
│   │   ├── reviewController.js   # Review handlers
│   │   └── locationController.js # Location handlers
│   │
│   ├── services/                  # Business Services
│   │   ├── authService.js        # Auth logic
│   │   ├── bookingService.js     # Booking logic
│   │   ├── paymentService.js     # Payment logic
│   │   ├── chatService.js        # Chat logic
│   │   └── mapService.js         # Location calculation
│   │
│   ├── routes/                    # API Routes
│   │   ├── authRoutes.js         # /auth endpoints
│   │   ├── userRoutes.js         # /users endpoints
│   │   ├── workerRoutes.js       # /workers endpoints
│   │   ├── bookingRoutes.js      # /bookings endpoints
│   │   ├── paymentRoutes.js      # /payments endpoints
│   │   ├── chatRoutes.js         # /chat endpoints
│   │   ├── reviewRoutes.js       # /reviews endpoints
│   │   └── locationRoutes.js     # /location endpoints
│   │
│   ├── middlewares/               # Express Middlewares
│   │   ├── authMiddleware.js     # JWT verification
│   │   ├── roleMiddleware.js     # Role-based access
│   │   └── errorMiddleware.js    # Error handling
│   │
│   ├── sockets/                   # Real-time Handlers 🔥
│   │   ├── chatSocket.js         # Chat events
│   │   └── trackingSocket.js     # Live tracking events
│   │
│   ├── utils/                     # Utility Functions
│   │   ├── generateToken.js      # JWT token generation
│   │   ├── logger.js             # Logging system
│   │   ├── helpers.js            # Helper functions
│   │   ├── constants.js          # Enum constants
│   │   ├── validation.js         # Input validators
│   │   └── apiResponse.js        # Response formatter
│   │
│   ├── app.js                     # Express app configuration
│   └── server.js                  # Server entry point
│
├── uploads/                       # User uploaded files
│   └── (Generated at runtime)
│
├── logs/                          # Application logs
│   └── (Generated at runtime)
│
├── .env                           # Environment variables (local)
├── .env.example                   # Environment template
├── .gitignore                     # Git ignore patterns
├── package.json                   # Dependencies
├── setup.sh                       # Setup script (Linux/Mac)
├── setup.bat                      # Setup script (Windows)
├── README.md                      # Main documentation
├── API_DOCS.md                    # API documentation
└── SETUP.md                       # Setup guide
```

## 🔄 Data Flow Architecture

### 1. Authentication Flow
```
User Input (Frontend)
    ↓
POST /auth/user/signup
    ↓
authController.userSignup()
    ↓
authService.registerUser()
    ↓
User.save() → MongoDB
    ↓
generateToken() → JWT
    ↓
Response: { token, user }
```

### 2. Booking Flow
```
Frontend BookingFlow Component
    ↓
POST /bookings (with auth token)
    ↓
authMiddleware → verifies JWT
    ↓
bookingController.createBooking()
    ↓
bookingService.create()
    ↓
Booking.save() → MongoDB
    ↓
Socket.IO emit 'booking_created'
    ↓
Workers notified in real-time
```

### 3. Payment Processing
```
User clicks "Pay" (Frontend Payment.jsx)
    ↓
POST /payments (with bookingId)
    ↓
paymentController.processPayment()
    ↓
paymentService.charge()
    ↓
Payment.save() → MongoDB
    ↓
Update Booking status to "Paid"
    ↓
Socket.IO emit 'booking_paid'
    ↓
Frontend updates UI
```

### 4. Live Tracking 🔥
```
Booking Status Changed
    ↓
Socket.IO: emit 'start_tracking'
    ↓
trackingSocket received
    ↓
Location updated periodically
    ↓
Socket.IO: emit 'update_location'
    ↓
Frontend MapView receives update
    ↓
Marker position updates real-time
```

## 📊 Database Schema Design

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String,
  passwordHash: String (bcrypted),
  profileImage: String,
  address: {
    street: String,
    city: String,
    postalCode: String
  },
  wallet: Number (balance),
  creditScore: Number,
  emergencyContacts: Array,
  createdAt: Date,
  updatedAt: Date
}
```

### Worker Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String,
  specializations: Array,
  hourlyRate: Number,
  profileImage: String,
  bio: String,
  ratings: {
    average: Number,
    count: Number
  },
  isAvailable: Boolean,
  location: {
    type: "Point", // GeoJSON
    coordinates: [longitude, latitude]
  },
  verificationDocuments: Array,
  bankDetails: Object,
  createdAt: Date,
  updatedAt: Date
}
```

### Booking Collection
```javascript
{
  _id: ObjectId,
  bookingId: String (unique), // BK-XXXXXXXX format
  customerId: ObjectId (ref: User),
  workerId: ObjectId (ref: Worker),
  service: String,
  description: Text,
  status: String (Requested, Confirmed, On_The_Way, etc.),
  scheduledDate: Date,
  scheduledTime: String,
  location: {
    street: String,
    city: String,
    coordinates: [lon, lat]
  },
  estimatedDuration: Number (minutes),
  totalPrice: Number,
  paymentStatus: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Payment Collection
```javascript
{
  _id: ObjectId,
  bookingId: ObjectId (ref: Booking),
  userId: ObjectId (ref: User),
  amount: Number,
  paymentMethod: String (UPI, Card, etc.),
  transactionId: String,
  status: String (Success, Failed, Pending),
  refund: {
    amount: Number,
    status: String,
    reason: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🔗 API Endpoint Mapping

| Frontend Page | HTTP Method | Endpoint | Controller |
|---|---|---|---|
| Home | GET | /workers | workerController.getAvailableWorkers |
| Signup | POST | /auth/user/signup | authController.userSignup |
| Login | POST | /auth/user/login | authController.userLogin |
| BookingFlow | POST | /bookings | bookingController.createBooking |
| Booking History | GET | /users/history | userController.getBookingHistory |
| Payment | POST | /payments | paymentController.processPayment |
| Live Tracking | Socket.IO | start_tracking | trackingSocket |
| Chat Support | Socket.IO | send_message | chatSocket |
| Worker Profile | GET | /workers/:id | workerController.getWorkerProfile |
| Services | GET | /workers?specialization=X | workerController.getAvailableWorkers |
| Profile | GET /PUT | /users/profile | userController.profile |
| Rating | POST | /reviews | reviewController.createReview |

## 🔐 Security Layers

```
User Request
    ↓
CORS Middleware (whitelist origin)
    ↓
Body Parser (validate JSON)
    ↓
Auth Middleware (verify JWT)
    ↓
Role Middleware (check permissions)
    ↓
Input Validation (validate data)
    ↓
Controller Logic
    ↓
Error Middleware (handle errors)
    ↓
Response Formatting
```

## 🔌 Socket.IO Real-time Architecture

### Chat Socket Events
```
Connection Events:
├── join_chat (userId, chatRoomId)
├── send_message (message, receiverId)
├── mark_read (messageId)
├── typing (typingStatus)
└── disconnect

Broadcast Events:
├── receive_message (message data)
├── user_joined (userId)
├── user_typing (userId)
├── message_read (messageId)
└── user_left (userId)
```

### Tracking Socket Events
```
Connection Events:
├── start_tracking (bookingId, coordinates)
├── update_location (coordinates)
├── update_booking_status (status)
├── worker_arrived (bookingId)
├── work_completed (bookingId)
└── stop_tracking

Broadcast Events:
├── location_updated (coordinates)
├── worker_status_changed (status)
├── booking_eta_updated (estimatedTime)
└── worker_distance_changed (distance)
```

## 🛡️ Error Handling Strategy

```
Request Validation Error ───┐
Database Error ─────────────┤
Authentication Error ───────┤─→ Error Middleware
Business Logic Error ───────┤
                           ├→ Logger
                           ├→ Error Formatter
                           └→ Response with error code
```

## 📊 Caching Strategy

```
Frequently Accessed Data:
├── Worker listings → Cache for 30 min
├── Services list → Cache for 1 day
├── User ratings → Cache for 6 hours
└── Booking history → Cache for 1 hour
```

## 📈 Scalability Considerations

### Database Optimization
- **Indexing:** Created indexes on frequently queried fields
  - User: email, phone
  - Worker: specializations, location, availability
  - Booking: status, customerId, workerId

### Horizontal Scaling
- Use load balancer (nginx, HAProxy)
- Replicate backend servers
- Use session store (Redis)
- Use message queue (RabbitMQ)

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Enable caching (Redis)
- Use CDN for static files

## 🔄 Request Response Lifecycle

```
1. Request arrives at Express
   ↓
2. Parse request (headers, body)
   ↓
3. Match route
   ↓
4. Execute middlewares (CORS, Auth, etc)
   ↓
5. Execute controller function
   ↓
6. Database operations (if needed)
   ↓
7. Format response using ApiResponse
   ↓
8. Send response to client
   ↓
9. Socket.IO broadcast (if needed)
```

## 🧪 Testing Strategy

### Unit Tests
```
services/
├── authService.test.js
├── bookingService.test.js
└── paymentService.test.js
```

### Integration Tests
```
routes/
├── authRoutes.test.js
├── bookingRoutes.test.js
└── paymentRoutes.test.js
```

### End-to-End Tests
```
e2e/
├── bookingFlow.test.js
├── paymentFlow.test.js
└── trackingFlow.test.js
```

## 🚀 Deployment Pipeline

```
Code Push → GitHub
    ↓
GitHub Actions CI
    ↓
Run Tests
    ↓
Build Docker Image
    ↓
Push to Docker Hub
    ↓
Deploy to AWS/Heroku
    ↓
Health Check
    ↓
Monitor & Log
```

---

**📝 Note:** This architecture is designed to scale from startup to enterprise level while maintaining code quality and performance.
