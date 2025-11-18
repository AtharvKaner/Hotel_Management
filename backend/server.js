const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Initialize database connection
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import routes
const hotelRoutes = require('./routes/hotels');
const bookingRoutes = require('./routes/bookings');
const wishlistRoutes = require('./routes/wishlist');
const customerRoutes = require('./routes/customers');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const migrateRoutes = require('./routes/migrate');
const roomRoutes = require('./routes/rooms');

// Use routes
app.use('/api/hotels', hotelRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/migrate', migrateRoutes);
app.use('/api/rooms', roomRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Hotel Management API - MySQL Database Integrated',
    version: '2.0.0',
    database: 'MySQL',
    endpoints: {
      hotels: '/api/hotels',
      bookings: '/api/bookings',
      wishlist: '/api/wishlist',
      customers: '/api/customers'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server with automatic port fallback if EADDRINUSE
const MAX_PORT_TRIES = 10;

function startServer(port, triesLeft = MAX_PORT_TRIES) {
  const server = app
    .listen(port, () => {
      console.log(`Server is running on port ${port}`);
      console.log(`Environment: ${process.env.NODE_ENV}`);
    })
    .on('error', (err) => {
      if (err && err.code === 'EADDRINUSE' && triesLeft > 0) {
        const nextPort = port + 1;
        console.warn(
          `Port ${port} is already in use. Trying port ${nextPort}... (${triesLeft - 1} more attempts)`
        );
        setTimeout(() => startServer(nextPort, triesLeft - 1), 500);
      } else {
        console.error('Failed to start server:', err);
        process.exit(1);
      }
    });
  return server;
}

startServer(Number(PORT));
