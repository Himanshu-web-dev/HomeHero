/**
 * ============================================
 * Server Entry Point
 * ============================================
 * Starts server with Socket.IO and Database
 */

const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const connectDB = require('./config/db');
const config = require('./config/env');
const logger = require('./utils/logger');

// Import socket handlers
const chatSocket = require('./sockets/chatSocket');
const trackingSocket = require('./sockets/trackingSocket');

// Create HTTP server
const server = http.createServer(app);

// Socket.IO Configuration
const io = new Server(server, {
  cors: {
    origin: config.corsOrigin,
    methods: ['GET', 'POST'],
    credentials: true,
  },
  maxHttpBufferSize: 1e6,
  connectTimeout: 45000,
});

// ============ SOCKET.IO CONNECTION ============
io.on('connection', (socket) => {
  logger.success('Client connected', { socketId: socket.id });

  // Register socket handlers
  chatSocket(io, socket);
  trackingSocket(io, socket);

  socket.on('disconnect', () => {
    logger.info('Client disconnected', { socketId: socket.id });
  });
});

// Make io accessible to controllers if needed
app.use((req, res, next) => {
  req.io = io;
  next();
});

// ============ START SERVER ============
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start listening
    server.listen(config.port, () => {
      logger.success('🚀 Server Started!', {
        port: config.port,
        environment: config.nodeEnv,
        apiUrl: config.apiUrl,
      });
      
      console.log(`
╔═══════════════════════════════════════════════════════╗
║         🏠 HomeHero Backend API Server Started        ║
╠═══════════════════════════════════════════════════════╣
║ 🌐 API URL:      ${config.apiUrl.padEnd(47)}║
║ 📡 Port:         ${String(config.port).padEnd(47)}║
║ 🛢️  Database:    ${config.mongodbUri.substring(0, 40).padEnd(47)}║
║ 🔐 JWT Expires:  ${config.jwtExpire.padEnd(47)}║
║ 🚀 Environment:  ${config.nodeEnv.padEnd(47)}║
╠═══════════════════════════════════════════════════════╣
║ ✅ Ready for connections!                            ║
╚═══════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    logger.error('Failed to start server', { error: error.message });
    process.exit(1);
  }
};

// Handle signal
process.on('SIGINT', () => {
  logger.warn('Server shutting down...');
  server.close(() => {
    logger.success('Server shut down gracefully');
    process.exit(0);
  });
});

// Start the server
startServer();

module.exports = server;
