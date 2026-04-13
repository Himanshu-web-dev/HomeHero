# 🔌 Backend API Documentation

Complete API reference for HomeHero Backend

## 🌐 Base URL
```
http://localhost:5000/api
```

## 📋 Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### User Sign Up
```http
POST /auth/user/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123"
}

Response: 201 Created
{
  "success": true,
  "message": "✅ Sign up successful",
  "token": "eyJhbGc...",
  "user": { ... }
}
```

### User Login
```http
POST /auth/user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
```

### Worker Sign Up
```http
POST /auth/worker/signup

{
  "name": "John Plumber",
  "email": "plumber@example.com",
  "phone": "9876543211",
  "password": "password123",
  "specializations": ["Plumbing", "Electrical"],
  "experience": 5
}
```

### Worker Login
```http
POST /auth/worker/login
```

---

## 👤 User Endpoints (Protected)

### Get User Profile
```http
GET /users/profile
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "user": { ... }
}
```

### Update User Profile
```http
PUT /users/profile
Authorization: Bearer <token>

{
  "name": "Jane Doe",
  "phone": "9876543212",
  "profileImage": "url",
  "gender": "Female"
}
```

### Get Booking History
```http
GET /users/history?status=Completed&limit=10&page=1
Authorization: Bearer <token>
```

### Get User Stats
```http
GET /users/stats
Authorization: Bearer <token>
```

### Delete Account
```http
DELETE /users/account
Authorization: Bearer <token>

{
  "password": "password123"
}
```

---

## 👷 Worker Endpoints

### Get Available Workers
```http
GET /workers?specialization=Plumbing&city=Mumbai&limit=20
```

### Get Worker Profile
```http
GET /workers/:id
```

### Update Worker Profile (Protected)
```http
PUT /workers/profile
Authorization: Bearer <token>

{
  "bio": "Professional plumber",
  "specializations": ["Plumbing"],
  "hourlyRate": 500
}
```

### Get Worker Jobs (Protected)
```http
GET /workers/jobs
Authorization: Bearer <token>
```

### Set Availability (Protected)
```http
PATCH /workers/availability
Authorization: Bearer <token>

{
  "status": "Available" // or "Busy", "Offline"
}
```

### Get Worker Stats (Protected)
```http
GET /workers/stats
Authorization: Bearer <token>
```

---

## 📦 Booking Endpoints (Protected)

### Create Booking
```http
POST /bookings
Authorization: Bearer <token>

{
  "service": "Plumbing",
  "description": "Leaky tap repair",
  "scheduledDate": "2026-04-20T10:00:00Z",
  "scheduledTime": "10:00 AM",
  "location": {
    "street": "123 Main St",
    "city": "Mumbai",
    "postalCode": "400001"
  },
  "totalPrice": 500,
  "customerName": "John Doe",
  "customerPhone": "9876543210"
}

Response: 201 Created
```

### Get User Bookings
```http
GET /bookings
Authorization: Bearer <token>
```

### Get Booking Details
```http
GET /bookings/:id
Authorization: Bearer <token>
```

### Update Booking Status
```http
PATCH /bookings/:id/status
Authorization: Bearer <token>

{
  "status": "Confirmed" // Requested, Confirmed, On_The_Way, etc
}
```

### Cancel Booking
```http
DELETE /bookings/:id
Authorization: Bearer <token>

{
  "reason": "Emergency cancellation"
}
```

---

## 💳 Payment Endpoints (Protected)

### Process Payment
```http
POST /payments
Authorization: Bearer <token>

{
  "bookingId": "607f191e810c19729de860ea",
  "amount": 500,
  "paymentMethod": "UPI" // UPI, Card, NetBanking, Wallet, Cash
}

Response: 201 Created
```

### Get Payment History
```http
GET /payments/history
Authorization: Bearer <token>
```

---

## ⭐ Review Endpoints

### Get Reviews
```http
GET /reviews?revieweeId=<id>&revieweeType=Worker&limit=10

Response: 200 OK
{
  "reviews": [ ... ],
  "pagination": { ... }
}
```

### Create Review (Protected)
```http
POST /reviews
Authorization: Bearer <token>

{
  "bookingId": "607f191e810c19729de860ea",
  "revieweeId": "507f191e810c19729de860ea",
  "revieweeType": "Worker",
  "rating": 5,
  "title": "Excellent work",
  "comment": "Very professional and on time",
  "categories": {
    "cleanliness": 5,
    "professionalism": 5,
    "punctuality": 5,
    "communication": 5,
    "workQuality": 5
  }
}
```

---

## 💬 Chat Endpoints (Protected)

### Send Message
```http
POST /chat
Authorization: Bearer <token>

{
  "receiverId": "507f191e810c19729de860ea",
  "message": "When will you arrive?",
  "messageType": "Text", // Text, Image, File, Location
  "bookingId": "607f191e810c19729de860ea"
}
```

### Get Chat History
```http
GET /chat/:receiverId
Authorization: Bearer <token>
```

---

## 📍 Location Endpoints

### Get Nearby Workers
```http
POST /location/nearby

{
  "latitude": 19.0760,
  "longitude": 72.8777,
  "specialization": "Plumbing",
  "maxDistance": 50
}
```

### Update Worker Location (Protected)
```http
POST /location/update
Authorization: Bearer <token>

{
  "latitude": 19.0760,
  "longitude": 72.8777
}
```

### Calculate Route
```http
POST /location/route

{
  "fromLat": 19.0760,
  "fromLon": 72.8777,
  "toLat": 19.0820,
  "toLon": 72.8840
}

Response:
{
  "route": {
    "distance": "5.2",
    "estimatedTimeMinutes": 10,
    "estimatedFare": 102
  }
}
```

---

## 🔌 Socket.IO Events

### Chat Events
```javascript
// Emit
socket.emit('send_message', { senderId, receiverId, message })
socket.emit('typing', { senderId, receiverId })
socket.emit('mark_read', { messageId })

// Listen
socket.on('receive_message', (data) => {})
socket.on('user_typing', ({senderId}) => {})
```

### Live Tracking Events
```javascript
// Emit
socket.emit('start_tracking', { bookingId, workerId })
socket.emit('update_location', { bookingId, latitude, longitude })
socket.emit('worker_arrived', { bookingId })
socket.emit('work_completed', { bookingId })

// Listen
socket.on('location_updated', (data) => {})
socket.on('booking_status_changed', (data) => {})
```

---

## ⚠️ Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | Access denied |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists |
| 500 | Server Error | Internal server error |

---

## 📊 Common Response Format

### Success
```json
{
  "success": true,
  "message": "✅ Operation successful",
  "data": { /* response data */ }
}
```

### Error
```json
{
  "success": false,
  "message": "❌ Error message",
  "errors": [ /* validation errors */ ]
}
```

---

## 🧪 Testing

Use Postman collection: `./postman-collection.json`

Or use cURL:
```bash
curl -X POST http://localhost:5000/api/auth/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

---

## 📚 Additional Resources

- [Setup Guide](./SETUP.md)
- [Project Structure](./PROJECT_STRUCTURE.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Contributing](./CONTRIBUTING.md)
