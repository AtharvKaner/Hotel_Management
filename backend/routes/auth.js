const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    // Validate input
    if (!username || !email || !phone || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Split username into first and last name
    const nameParts = username.trim().split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

    // Check if user already exists
    const [existingUsers] = await db.query(
      'SELECT * FROM customer WHERE Email = ? OR Phone = ?',
      [email, phone]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({ 
        success: false, 
        message: 'User with this email or phone already exists' 
      });
    }

    // Insert new customer with password
    const [result] = await db.query(
      `INSERT INTO customer (First_Name, Last_Name, Email, Phone, Address, Password) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [firstName, lastName, email, phone, 'Not provided', password]
    );

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        customerId: result.insertId,
        username,
        email,
        phone
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Registration failed. Please try again.';
    if (error.code === 'ER_DUP_ENTRY') {
      errorMessage = 'User with this email or phone already exists';
    } else if (error.code === 'ER_BAD_FIELD_ERROR') {
      errorMessage = 'Database setup error. Password column may be missing.';
    }
    
    res.status(500).json({ 
      success: false, 
      message: errorMessage,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email and password are required' 
      });
    }

    // Find user by email and password
    const [users] = await db.query(
      'SELECT Customer_ID, First_Name, Last_Name, Email, Phone FROM customer WHERE Email = ? AND Password = ?',
      [email, password]
    );

    if (users.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    const user = users[0];

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        customerId: user.Customer_ID,
        username: `${user.First_Name} ${user.Last_Name}`.trim(),
        email: user.Email,
        phone: user.Phone
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    
    let errorMessage = 'Login failed. Please try again.';
    if (error.code === 'ER_BAD_FIELD_ERROR') {
      errorMessage = 'Database setup error. Password column may be missing.';
    }
    
    res.status(500).json({ 
      success: false, 
      message: errorMessage,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Check if email exists
router.get('/check-email/:email', async (req, res) => {
  try {
    const { email } = req.params;
    
    const [users] = await db.query(
      'SELECT Customer_ID FROM customer WHERE Email = ?',
      [email]
    );

    res.json({
      success: true,
      exists: users.length > 0
    });
  } catch (error) {
    console.error('Check email error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to check email' 
    });
  }
});

module.exports = router;
