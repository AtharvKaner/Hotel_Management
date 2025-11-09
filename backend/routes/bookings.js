const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all bookings
router.get('/', async (req, res) => {
  try {
    const [bookings] = await db.query(`
      SELECT 
        b.*,
        h.name as hotel_name,
        h.location as hotel_location,
        c.name as customer_name,
        c.email as customer_email,
        c.phone as customer_phone
      FROM Booking b
      JOIN Hotel h ON b.hotel_id = h.hotel_id
      JOIN Customer c ON b.customer_id = c.customer_id
      ORDER BY b.created_at DESC
    `);

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message
    });
  }
});

// GET single booking by ID
router.get('/:id', async (req, res) => {
  try {
    const [bookings] = await db.query(`
      SELECT 
        b.*,
        h.name as hotel_name,
        h.location as hotel_location,
        c.name as customer_name,
        c.email as customer_email,
        c.phone as customer_phone
      FROM Booking b
      JOIN Hotel h ON b.hotel_id = h.hotel_id
      JOIN Customer c ON b.customer_id = c.customer_id
      WHERE b.booking_id = ?
    `, [req.params.id]);

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: bookings[0]
    });
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching booking',
      error: error.message
    });
  }
});

// CREATE new booking
router.post('/', async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    await connection.beginTransaction();

    const {
      hotelId,
      guestName,
      guestEmail,
      guestPhone,
      checkIn,
      checkOut,
      guests,
      roomId,
      specialRequests,
      totalPrice
    } = req.body;

    // Validation
    if (!hotelId || !guestName || !guestEmail || !checkIn || !checkOut || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: hotelId, guestName, guestEmail, checkIn, checkOut, guests'
      });
    }

    // Check or create customer
    let [customers] = await connection.query(
      'SELECT customer_id FROM Customer WHERE email = ?',
      [guestEmail]
    );

    let customerId;
    if (customers.length > 0) {
      customerId = customers[0].customer_id;
      // Update customer info
      await connection.query(
        'UPDATE Customer SET name = ?, phone = ? WHERE customer_id = ?',
        [guestName, guestPhone || '', customerId]
      );
    } else {
      // Create new customer
      const [result] = await connection.query(
        'INSERT INTO Customer (name, email, phone) VALUES (?, ?, ?)',
        [guestName, guestEmail, guestPhone || '']
      );
      customerId = result.insertId;
    }

    // Generate booking number
    const bookingNumber = `BK${Date.now()}${Math.floor(Math.random() * 1000)}`;

    // Create booking
    const [bookingResult] = await connection.query(
      `INSERT INTO Booking 
       (booking_number, hotel_id, room_id, customer_id, check_in, check_out, guests, total_price, special_requests, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')`,
      [bookingNumber, hotelId, roomId || null, customerId, checkIn, checkOut, guests, totalPrice || 0, specialRequests || '']
    );

    const bookingId = bookingResult.insertId;

    // Update room status if room is specified
    if (roomId) {
      await connection.query(
        'UPDATE Room SET status = "occupied" WHERE room_id = ?',
        [roomId]
      );
    }

    await connection.commit();

    // Fetch the created booking with joined data
    const [newBooking] = await connection.query(`
      SELECT 
        b.*,
        h.name as hotel_name,
        h.location as hotel_location,
        c.name as customer_name,
        c.email as customer_email
      FROM Booking b
      JOIN Hotel h ON b.hotel_id = h.hotel_id
      JOIN Customer c ON b.customer_id = c.customer_id
      WHERE b.booking_id = ?
    `, [bookingId]);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: newBooking[0]
    });

  } catch (error) {
    await connection.rollback();
    console.error('Error creating booking:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  } finally {
    connection.release();
  }
});

// UPDATE booking
router.put('/:id', async (req, res) => {
  try {
    const bookingId = parseInt(req.params.id);
    const updates = req.body;

    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(updates), bookingId];

    await db.query(`UPDATE Booking SET ${fields} WHERE booking_id = ?`, values);

    const [updatedBooking] = await db.query(`
      SELECT 
        b.*,
        h.name as hotel_name,
        c.name as customer_name,
        c.email as customer_email
      FROM Booking b
      JOIN Hotel h ON b.hotel_id = h.hotel_id
      JOIN Customer c ON b.customer_id = c.customer_id
      WHERE b.booking_id = ?
    `, [bookingId]);

    res.json({
      success: true,
      message: 'Booking updated successfully',
      data: updatedBooking[0]
    });
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating booking',
      error: error.message
    });
  }
});

// DELETE booking (cancel)
router.delete('/:id', async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    await connection.beginTransaction();

    const bookingId = parseInt(req.params.id);

    // Get booking details
    const [booking] = await connection.query(
      'SELECT room_id FROM Booking WHERE booking_id = ?',
      [bookingId]
    );

    if (booking.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Update booking status to cancelled
    await connection.query(
      'UPDATE Booking SET status = "cancelled" WHERE booking_id = ?',
      [bookingId]
    );

    // Update room status if room exists
    if (booking[0].room_id) {
      await connection.query(
        'UPDATE Room SET status = "available" WHERE room_id = ?',
        [booking[0].room_id]
      );
    }

    await connection.commit();

    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    await connection.rollback();
    console.error('Error cancelling booking:', error);
    res.status(500).json({
      success: false,
      message: 'Error cancelling booking',
      error: error.message
    });
  } finally {
    connection.release();
  }
});

// GET bookings by email
router.get('/user/:email', async (req, res) => {
  try {
    const [bookings] = await db.query(`
      SELECT 
        b.*,
        h.name as hotel_name,
        h.location as hotel_location,
        c.name as customer_name,
        c.email as customer_email
      FROM Booking b
      JOIN Hotel h ON b.hotel_id = h.hotel_id
      JOIN Customer c ON b.customer_id = c.customer_id
      WHERE c.email = ?
      ORDER BY b.created_at DESC
    `, [req.params.email]);

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user bookings',
      error: error.message
    });
  }
});

module.exports = router;
