const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET available rooms for a hotel
router.get('/rooms/:hotelId', async (req, res) => {
  try {
    const { hotelId } = req.params;
    const { checkIn, checkOut } = req.query;

    let query = `
      SELECT 
        r.Room_ID,
        r.Room_No,
        r.Type,
        r.Price,
        r.Status,
        h.Name as hotel_name
      FROM room r
      JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
      WHERE r.Hotel_ID = ?
    `;

    const params = [hotelId];

    // Always check if room is available first
    query += ` AND r.Status = 'Available'`;

    // If dates provided, also check for conflicting bookings
    if (checkIn && checkOut) {
      query += ` AND r.Room_ID NOT IN (
        SELECT Room_ID FROM booking 
        WHERE Status IN ('Confirmed', 'Checked-In')
        AND (
          (Check_in <= ? AND Check_out >= ?) OR
          (Check_in <= ? AND Check_out >= ?) OR
          (Check_in >= ? AND Check_out <= ?)
        )
      )`;
      params.push(checkOut, checkOut, checkIn, checkIn, checkIn, checkOut);
    }

    query += ` ORDER BY r.Type, r.Price`;

    const [rooms] = await db.query(query, params);

    // Group by room type
    const grouped = rooms.reduce((acc, room) => {
      if (!acc[room.Type]) {
        acc[room.Type] = [];
      }
      acc[room.Type].push(room);
      return acc;
    }, {});

    res.json({
      success: true,
      count: rooms.length,
      data: rooms,
      grouped: grouped
    });
  } catch (error) {
    console.error('Error fetching rooms:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching rooms',
      error: error.message
    });
  }
});

// GET all bookings
router.get('/', async (req, res) => {
  try {
    const [bookings] = await db.query(`
      SELECT 
        b.*,
        h.Name as hotel_name,
        h.Location as hotel_location,
        CONCAT(c.First_Name, ' ', c.Last_Name) as customer_name,
        c.Email as customer_email,
        c.Phone as customer_phone,
        r.Room_No,
        r.Type as room_type,
        r.Price as room_price
      FROM booking b
      JOIN hotel h ON b.Room_ID IN (SELECT Room_ID FROM room WHERE Hotel_ID = h.Hotel_ID)
      JOIN customer c ON b.Customer_ID = c.Customer_ID
      LEFT JOIN room r ON b.Room_ID = r.Room_ID
      ORDER BY b.Booking_ID DESC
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
      roomId,
      customerId,
      checkIn,
      checkOut
    } = req.body;

    // Validation
    if (!roomId || !customerId || !checkIn || !checkOut) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: roomId, customerId, checkIn, checkOut'
      });
    }

    // Check if room is available
    const [room] = await connection.query(
      'SELECT * FROM room WHERE Room_ID = ? AND Status = "Available"',
      [roomId]
    );

    if (room.length === 0) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'Room is not available'
      });
    }

    // Check for conflicting bookings
    const [conflicts] = await connection.query(
      `SELECT * FROM booking 
       WHERE Room_ID = ? 
       AND Status IN ('Confirmed', 'Checked-In')
       AND (
         (Check_in <= ? AND Check_out >= ?) OR
         (Check_in <= ? AND Check_out >= ?) OR
         (Check_in >= ? AND Check_out <= ?)
       )`,
      [roomId, checkOut, checkOut, checkIn, checkIn, checkIn, checkOut]
    );

    if (conflicts.length > 0) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'Room is already booked for these dates'
      });
    }

    // Create booking
    const [bookingResult] = await connection.query(
      `INSERT INTO booking (Customer_ID, Room_ID, Check_in, Check_out, Status) 
       VALUES (?, ?, ?, ?, 'Confirmed')`,
      [customerId, roomId, checkIn, checkOut]
    );

    const bookingId = bookingResult.insertId;

    // Update room status to Booked
    await connection.query(
      'UPDATE room SET Status = "Booked" WHERE Room_ID = ?',
      [roomId]
    );

    await connection.commit();

    // Fetch the created booking with joined data
    const [newBooking] = await db.query(`
      SELECT 
        b.*,
        h.Name as hotel_name,
        h.Location as hotel_location,
        CONCAT(c.First_Name, ' ', c.Last_Name) as customer_name,
        c.Email as customer_email,
        c.Phone as customer_phone,
        r.Room_No,
        r.Type as room_type,
        r.Price as room_price
      FROM booking b
      JOIN room r ON b.Room_ID = r.Room_ID
      JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
      JOIN customer c ON b.Customer_ID = c.Customer_ID
      WHERE b.Booking_ID = ?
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

// 2️⃣ CANCEL booking (TASK 2: BOOKING PAGE - Trigger will auto-update room status)
router.delete('/:id', async (req, res) => {
  try {
    const bookingId = parseInt(req.params.id);

    // Get booking details before cancellation
    const [booking] = await db.query(
      'SELECT Room_ID, Status FROM booking WHERE Booking_ID = ?',
      [bookingId]
    );

    if (booking.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Update booking status to Cancelled
    // Trigger will automatically update room status to 'Available'
    await db.query(
      'UPDATE booking SET Status = "Cancelled" WHERE Booking_ID = ?',
      [bookingId]
    );

    res.json({
      success: true,
      message: 'Booking cancelled successfully. Room status updated by trigger.',
      data: {
        bookingId: bookingId,
        roomId: booking[0].Room_ID
      }
    });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({
      success: false,
      message: 'Error cancelling booking',
      error: error.message
    });
  }
});

// 2️⃣ CHECKOUT booking (TASK 2: BOOKING PAGE - Trigger will auto-update room status)
router.put('/:id/checkout', async (req, res) => {
  try {
    const bookingId = parseInt(req.params.id);

    // Update booking status to Checked-Out
    // Trigger will automatically update room status to 'Available'
    const [result] = await db.query(
      'UPDATE booking SET Status = "Checked-Out" WHERE Booking_ID = ?',
      [bookingId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking checked out successfully. Room status updated by trigger.'
    });
  } catch (error) {
    console.error('Error checking out:', error);
    res.status(500).json({
      success: false,
      message: 'Error checking out',
      error: error.message
    });
  }
});

// GET bookings for a customer (Dashboard view)
router.get('/customer/:customerId', async (req, res) => {
  try {
    const customerId = req.params.customerId;
    
    // Try to use Booking_Details view first, fall back to manual join if view doesn't exist
    let bookings;
    try {
      // Attempt to query from Booking_Details view
      [bookings] = await db.query(`
        SELECT * FROM Booking_Details 
        WHERE Customer_ID = ?
        ORDER BY Check_in DESC
      `, [customerId]);
    } catch (viewError) {
      // If view doesn't exist, use manual join query
      console.log('Booking_Details view not found, using manual query');
      [bookings] = await db.query(`
        SELECT 
          b.Booking_ID,
          b.Check_in,
          b.Check_out,
          b.Status,
          h.Name as Hotel_Name,
          h.Location as Hotel_Location,
          h.Contact_Number as Hotel_Contact,
          r.Room_No,
          r.Type as Room_Type,
          r.Price as Room_Price,
          CONCAT(c.First_Name, ' ', c.Last_Name) as Customer_Name,
          c.Email as Customer_Email,
          c.Phone as Customer_Phone,
          p.Amount as Payment_Amount,
          p.Method as Payment_Method,
          p.Payment_Date
        FROM booking b
        JOIN room r ON b.Room_ID = r.Room_ID
        JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
        JOIN customer c ON b.Customer_ID = c.Customer_ID
        LEFT JOIN payment p ON b.Booking_ID = p.Booking_ID
        WHERE b.Customer_ID = ?
        ORDER BY b.Check_in DESC
      `, [customerId]);
    }

    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
      message: bookings.length === 0 ? 'No bookings found' : undefined
    });
  } catch (error) {
    console.error('Error fetching customer bookings:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching customer bookings',
      error: error.message
    });
  }
});

module.exports = router;
