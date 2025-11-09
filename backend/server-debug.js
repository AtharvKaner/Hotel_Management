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

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Root endpoint
app.get('/', (req, res) => {
  console.log('Root endpoint hit');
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

// Hotels endpoint - inline for debugging
app.get('/api/hotels', async (req, res) => {
  console.log('Hotels endpoint hit');
  try {
    const query = `SELECT h.Hotel_ID as hotel_id, h.Name as name, h.Location as location, 
                   h.Rating as rating, h.No_of_Rooms as total_rooms, h.Contact_Number as phone, 
                   h.Email as email, MIN(r.Price) as price_per_night 
                   FROM hotel h 
                   LEFT JOIN room r ON h.Hotel_ID = r.Hotel_ID 
                   WHERE 1=1 
                   GROUP BY h.Hotel_ID, h.Name, h.Location, h.Rating, h.No_of_Rooms, h.Contact_Number, h.Email 
                   ORDER BY h.Rating DESC`;
    
    console.log('Executing query...');
    const [hotels] = await db.query(query);
    console.log(`Query returned ${hotels.length} hotels`);

    // Add default values and format for frontend
    const hotelsWithDefaults = hotels.map(hotel => ({
      ...hotel,
      id: hotel.hotel_id,
      price: hotel.price_per_night || 0,
      reviews: 0,
      image_url: `https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800`,
      amenities: '[]',
      description: `Welcome to ${hotel.name} located in ${hotel.location}. Contact: ${hotel.phone}`,
      check_in_time: '3:00 PM',
      check_out_time: '11:00 AM'
    }));

    console.log('Sending response...');
    res.json({
      success: true,
      count: hotelsWithDefaults.length,
      data: hotelsWithDefaults
    });
    console.log('Response sent successfully');
  } catch (error) {
    console.error('Error fetching hotels:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotels',
      error: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error middleware caught:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  console.log('404 handler hit for:', req.url);
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log('Server is ready to accept connections');
});

// Handle server errors
server.on('error', (error) => {
  console.error('Server error:', error);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled rejection at:', promise, 'reason:', reason);
});
