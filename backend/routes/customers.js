const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all customers
router.get('/', async (req, res) => {
  try {
    const [customers] = await db.query('SELECT * FROM Customer ORDER BY created_at DESC');

    res.json({
      success: true,
      count: customers.length,
      data: customers
    });
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching customers',
      error: error.message
    });
  }
});

// GET single customer
router.get('/:id', async (req, res) => {
  try {
    const [customers] = await db.query(
      'SELECT * FROM Customer WHERE customer_id = ?',
      [req.params.id]
    );

    if (customers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.json({
      success: true,
      data: customers[0]
    });
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching customer',
      error: error.message
    });
  }
});

// GET customer by email
router.get('/email/:email', async (req, res) => {
  try {
    const [customers] = await db.query(
      'SELECT * FROM Customer WHERE email = ?',
      [req.params.email]
    );

    if (customers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.json({
      success: true,
      data: customers[0]
    });
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching customer',
      error: error.message
    });
  }
});

// CREATE new customer
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }

    // Check if email already exists
    const [existing] = await db.query(
      'SELECT customer_id FROM Customer WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Customer with this email already exists'
      });
    }

    const [result] = await db.query(
      'INSERT INTO Customer (name, email, phone, address) VALUES (?, ?, ?, ?)',
      [name, email, phone || '', address || '']
    );

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: {
        customer_id: result.insertId,
        name,
        email
      }
    });
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating customer',
      error: error.message
    });
  }
});

// UPDATE customer
router.put('/:id', async (req, res) => {
  try {
    const customerId = parseInt(req.params.id);
    const updates = req.body;

    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(updates), customerId];

    await db.query(`UPDATE Customer SET ${fields} WHERE customer_id = ?`, values);

    res.json({
      success: true,
      message: 'Customer updated successfully'
    });
  } catch (error) {
    console.error('Error updating customer:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating customer',
      error: error.message
    });
  }
});

// DELETE customer
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM Customer WHERE customer_id = ?', [req.params.id]);

    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting customer:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting customer',
      error: error.message
    });
  }
});

// GET customer bookings
router.get('/:id/bookings', async (req, res) => {
  try {
    const [bookings] = await db.query(`
      SELECT 
        b.*,
        h.name as hotel_name,
        h.location as hotel_location
      FROM Booking b
      JOIN Hotel h ON b.hotel_id = h.hotel_id
      WHERE b.customer_id = ?
      ORDER BY b.created_at DESC
    `, [req.params.id]);

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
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
