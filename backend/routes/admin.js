const express = require('express');
const router = express.Router();
const db = require('../config/database');

// 3️⃣ ADMIN DASHBOARD - Get overview statistics
router.get('/stats', async (req, res) => {
  try {
    // Total bookings
    const [totalBookings] = await db.query(
      'SELECT COUNT(*) as total FROM booking'
    );

    // Total revenue from payments
    const [totalRevenue] = await db.query(
      'SELECT SUM(Amount) as total FROM payment'
    );

    // Bookings by status
    const [bookingsByStatus] = await db.query(
      `SELECT Status, COUNT(*) as count 
       FROM booking 
       GROUP BY Status`
    );

    // Room occupancy
    const [roomStats] = await db.query(
      `SELECT 
        COUNT(*) as total_rooms,
        SUM(CASE WHEN Status = 'Available' THEN 1 ELSE 0 END) as available,
        SUM(CASE WHEN Status = 'Booked' THEN 1 ELSE 0 END) as booked,
        SUM(CASE WHEN Status = 'Maintenance' THEN 1 ELSE 0 END) as maintenance
       FROM room`
    );

    // Recent bookings
    const [recentBookings] = await db.query(
      `SELECT 
        b.Booking_ID,
        b.Check_in,
        b.Check_out,
        b.Status,
        CONCAT(c.First_Name, ' ', c.Last_Name) as customer_name,
        r.Room_No,
        r.Type as room_type,
        h.Name as hotel_name
       FROM booking b
       JOIN customer c ON b.Customer_ID = c.Customer_ID
       JOIN room r ON b.Room_ID = r.Room_ID
       JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
       ORDER BY b.Booking_ID DESC
       LIMIT 10`
    );

    res.json({
      success: true,
      data: {
        totalBookings: totalBookings[0].total,
        totalRevenue: parseFloat(totalRevenue[0].total || 0),
        bookingsByStatus: bookingsByStatus,
        roomStats: roomStats[0],
        recentBookings: recentBookings
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics',
      error: error.message
    });
  }
});

// 3️⃣ ADMIN DASHBOARD - Get all payments
router.get('/payments', async (req, res) => {
  try {
    const [payments] = await db.query(
      `SELECT 
        p.Payment_ID,
        p.Amount,
        p.Payment_Date,
        p.Payment_Method,
        b.Booking_ID,
        b.Check_in,
        b.Check_out,
        CONCAT(c.First_Name, ' ', c.Last_Name) as customer_name,
        h.Name as hotel_name,
        r.Room_No
       FROM payment p
       JOIN booking b ON p.Booking_ID = b.Booking_ID
       JOIN customer c ON b.Customer_ID = c.Customer_ID
       JOIN room r ON b.Room_ID = r.Room_ID
       JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
       ORDER BY p.Payment_Date DESC`
    );

    res.json({
      success: true,
      count: payments.length,
      data: payments
    });
  } catch (error) {
    console.error('Error fetching payments:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payments',
      error: error.message
    });
  }
});

// 3️⃣ ADMIN DASHBOARD - Get payment logs (auto-inserted by trigger)
router.get('/payment-logs', async (req, res) => {
  try {
    const [logs] = await db.query(
      'SELECT * FROM Payment_Log ORDER BY Log_Time DESC LIMIT 50'
    );

    res.json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (error) {
    console.error('Error fetching payment logs:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payment logs',
      error: error.message
    });
  }
});

// 3️⃣ ADMIN DASHBOARD - Get all bookings with details
router.get('/bookings', async (req, res) => {
  try {
    const { status } = req.query;

    let query = `
      SELECT 
        b.Booking_ID,
        b.Check_in,
        b.Check_out,
        b.Status,
        c.Customer_ID,
        CONCAT(c.First_Name, ' ', c.Last_Name) as customer_name,
        c.Email as customer_email,
        c.Phone as customer_phone,
        r.Room_ID,
        r.Room_No,
        r.Type as room_type,
        r.Price,
        h.Hotel_ID,
        h.Name as hotel_name,
        h.Location
       FROM booking b
       JOIN customer c ON b.Customer_ID = c.Customer_ID
       JOIN room r ON b.Room_ID = r.Room_ID
       JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
    `;

    const params = [];
    if (status) {
      query += ' WHERE b.Status = ?';
      params.push(status);
    }

    query += ' ORDER BY b.Booking_ID DESC';

    const [bookings] = await db.query(query, params);

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Error fetching admin bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message
    });
  }
});

// 3️⃣ ADMIN DASHBOARD - Get revenue by hotel
router.get('/revenue-by-hotel', async (req, res) => {
  try {
    const [revenue] = await db.query(
      `SELECT 
        h.Hotel_ID,
        h.Name as hotel_name,
        h.Location,
        COUNT(b.Booking_ID) as total_bookings,
        SUM(p.Amount) as total_revenue
       FROM hotel h
       LEFT JOIN room r ON h.Hotel_ID = r.Hotel_ID
       LEFT JOIN booking b ON r.Room_ID = b.Room_ID
       LEFT JOIN payment p ON b.Booking_ID = p.Booking_ID
       GROUP BY h.Hotel_ID, h.Name, h.Location
       ORDER BY total_revenue DESC`
    );

    res.json({
      success: true,
      data: revenue.map(item => ({
        ...item,
        total_revenue: parseFloat(item.total_revenue || 0)
      }))
    });
  } catch (error) {
    console.error('Error fetching revenue by hotel:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching revenue data',
      error: error.message
    });
  }
});

module.exports = router;
