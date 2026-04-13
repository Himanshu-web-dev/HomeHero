# 🚀 Backend Setup Guide

Complete guide to setup and run HomeHero Backend

## ✅ Prerequisites

- **Node.js** v16 or higher ([Download](https://nodejs.org))
- **npm** v7 or higher (comes with Node.js)
- **MongoDB** (Local or Atlas Cloud) ([Download](https://www.mongodb.com/try/download/community))
- **Git** ([Download](https://git-scm.com))

## 📦 Installation

### 1. **Clone Repository**
```bash
git clone https://github.com/homehero/homehero.git
cd homehero/backend
```

### 2. **Install Dependencies**
```bash
npm install
```

Or use the setup script:
```bash
# Linux/Mac
bash setup.sh

# Windows
setup.bat
```

### 3. **Configure Environment**

Copy example environment file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/homehero
JWT_SECRET=your_secret_key_here
CORS_ORIGIN=http://localhost:3004
```

## 🗄️ Database Setup

### Option 1: Local MongoDB
```bash
# macOS (using Homebrew)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Windows
# Download from https://www.mongodb.com/try/download/community
# Run installer and follow prompts

# Linux
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Option 2: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create account and cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/homehero
```

## 🚀 Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Expected Output
```
╔═══════════════════════════════════════════════════════╗
║         🏠 HomeHero Backend API Server Started        ║
╠═══════════════════════════════════════════════════════╣
║ 🌐 API URL:      http://localhost:5000               ║
║ 📡 Port:         5000                                ║
║ 🛢️  Database:    mongodb://localhost:27017/homehero  ║
║ 🔐 JWT Expires:  7d                                  ║
║ 🚀 Environment:  development                         ║
╠═══════════════════════════════════════════════════════╣
║ ✅ Ready for connections!                            ║
╚═══════════════════════════════════════════════════════╝
```

## 🧪 Testing API

### Health Check
```bash
curl http://localhost:5000/api/health
```

### User Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/user/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "password123"
  }'
```

### User Login
```bash
curl -X POST http://localhost:5000/api/auth/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Database & environment config
│   ├── controllers/     # Business logic handlers
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── middlewares/    # Express middlewares
│   ├── services/       # Business services
│   ├── sockets/        # Real-time Socket.IO events
│   ├── utils/          # Helper functions
│   ├── app.js          # Express app configuration
│   └── server.js       # Server entry point
├── uploads/            # User uploads directory
├── .env                # Environment variables (local)
├── .env.example        # Environment template
├── package.json        # Dependencies
└── README.md           # Documentation
```

## 🔑 Key Features

✅ **JWT Authentication** - Secure token-based auth
✅ **MongoDB** - NoSQL database with Mongoose
✅ **Socket.IO** - Real-time communication
✅ **Error Handling** - Global error middleware
✅ **Logging** - Centralized logging
✅ **CORS Protection** - Cross-origin security
✅ **Input Validation** - Request validation
✅ **Rate Limiting** - (Can be added)

## 📚 Available Scripts

```bash
npm start              # Start production server
npm run dev            # Start development server (with reload)
npm test               # Run tests
npm run lint           # Run ESLint
npm run build          # Build for production
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running
```bash
# macOS
brew services list
brew services start mongodb-community

# Windows (Services)
# Open Services > Start MongoDB Server

# Linux
sudo systemctl start mongodb
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change PORT in `.env` or kill process using port 5000
```bash
# Find process
lsof -i :5000

# Kill process (macOS/Linux)
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### JWT Token Expired
**Solution:** Get new token by logging in again

### CORS Error
**Solution:** Add frontend URL to `CORS_ORIGIN` in `.env`
```env
CORS_ORIGIN=http://localhost:3004,http://yourfrontend.com
```

## 🔐 Security Best Practices

1. **Never commit `.env`** - Keep secrets safe
2. **Use strong JWT secret** - Change in production
3. **Enable HTTPS** - Use SSL certificates in production
4. **Validate inputs** - Always validate user input
5. **Rate limiting** - Implement rate limiting
6. **CORS properly** - Whitelist only needed origins

## 📈 Performance Tips

- Enable MongoDB indexing
- Use caching (Redis) for frequent queries
- Implement pagination for large datasets
- Use compression middleware
- Monitor with logging/monitoring tools

## 🚢 Deployment

### Heroku
```bash
heroku create homehero-api
git push heroku main
```

### AWS/GCP/DigitalOcean
- Set up Node.js runtime
- Configure database (MongoDB Atlas)
- Set environment variables
- Deploy code
- Set up CI/CD pipeline

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed guide.

## 📞 Support

- 📧 Email: support@homehero.com
- 💬 WhatsApp: +91-XXXXXXXXXX
- 🐛 Issues: [GitHub Issues](https://github.com/homehero/backend/issues)

## 📝 License

MIT License - see LICENSE file

---

**🎉 Happy coding! Backend is ready to go!**
