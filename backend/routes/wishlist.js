const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET wishlist for a user (by email or customer_id)
router.get('/:userIdentifier', async (req, res) => {
  try {
    const { userIdentifier } = req.params;
    
    // Check if it's an email or customer_id
    let query;
    let params;
    
    if (userIdentifier.includes('@')) {
      // It's an email
      query = `
        SELECT 
          w.wishlist_id,
          h.*,
          w.added_at
        FROM Wishlist w
        JOIN Hotel h ON w.hotel_id = h.hotel_id
        JOIN Customer c ON w.customer_id = c.customer_id
        WHERE c.email = ?
        ORDER BY w.added_at DESC
      `;
      params = [userIdentifier];
    } else {
      // It's a customer_id
      query = `
        SELECT 
          w.wishlist_id,
          h.*,
          w.added_at
        FROM Wishlist w
        JOIN Hotel h ON w.hotel_id = h.hotel_id
        WHERE w.customer_id = ?
        ORDER BY w.added_at DESC
      `;
      params = [parseInt(userIdentifier)];
    }

    const [wishlist] = await db.query(query, params);

    // Format data
    const formattedWishlist = wishlist.map(item => ({
      id: item.hotel_id,
      hotel_id: item.hotel_id,
      name: item.name,
      location: item.location,
      description: item.description,
      rating: item.rating,
      reviews: item.reviews,
      price: item.price_per_night,
      image: item.image_url,
      amenities: item.amenities ? JSON.parse(item.amenities) : [],
      addedAt: item.added_at
    }));

    res.json({
      success: true,
      count: formattedWishlist.length,
      data: formattedWishlist
    });
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching wishlist',
      error: error.message
    });
  }
});

// ADD hotel to wishlist
router.post('/:userIdentifier', async (req, res) => {
  try {
    const { userIdentifier } = req.params;
    const { hotel_id, email, name } = req.body;

    if (!hotel_id) {
      return res.status(400).json({
        success: false,
        message: 'Hotel ID is required'
      });
    }

    // Get or create customer
    let customerId;
    
    if (userIdentifier.includes('@') || email) {
      const customerEmail = userIdentifier.includes('@') ? userIdentifier : email;
      
      let [customers] = await db.query(
        'SELECT customer_id FROM Customer WHERE email = ?',
        [customerEmail]
      );

      if (customers.length > 0) {
        customerId = customers[0].customer_id;
      } else {
        // Create new customer
        const [result] = await db.query(
          'INSERT INTO Customer (name, email) VALUES (?, ?)',
          [name || 'Guest', customerEmail]
        );
        customerId = result.insertId;
      }
    } else {
      customerId = parseInt(userIdentifier);
    }

    // Check if already in wishlist
    const [existing] = await db.query(
      'SELECT * FROM Wishlist WHERE customer_id = ? AND hotel_id = ?',
      [customerId, hotel_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Hotel already in wishlist'
      });
    }

    // Add to wishlist
    await db.query(
      'INSERT INTO Wishlist (customer_id, hotel_id) VALUES (?, ?)',
      [customerId, hotel_id]
    );

    res.status(201).json({
      success: true,
      message: 'Hotel added to wishlist'
    });
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding to wishlist',
      error: error.message
    });
  }
});

// REMOVE hotel from wishlist
router.delete('/:userIdentifier/:hotelId', async (req, res) => {
  try {
    const { userIdentifier, hotelId } = req.params;

    let customerId;
    
    if (userIdentifier.includes('@')) {
      const [customers] = await db.query(
        'SELECT customer_id FROM Customer WHERE email = ?',
        [userIdentifier]
      );
      
      if (customers.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Customer not found'
        });
      }
      
      customerId = customers[0].customer_id;
    } else {
      customerId = parseInt(userIdentifier);
    }

    await db.query(
      'DELETE FROM Wishlist WHERE customer_id = ? AND hotel_id = ?',
      [customerId, parseInt(hotelId)]
    );

    res.json({
      success: true,
      message: 'Hotel removed from wishlist'
    });
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing from wishlist',
      error: error.message
    });
  }
});

// CLEAR entire wishlist
router.delete('/:userIdentifier', async (req, res) => {
  try {
    const { userIdentifier } = req.params;

    let customerId;
    
    if (userIdentifier.includes('@')) {
      const [customers] = await db.query(
        'SELECT customer_id FROM Customer WHERE email = ?',
        [userIdentifier]
      );
      
      if (customers.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Customer not found'
        });
      }
      
      customerId = customers[0].customer_id;
    } else {
      customerId = parseInt(userIdentifier);
    }

    await db.query('DELETE FROM Wishlist WHERE customer_id = ?', [customerId]);

    res.json({
      success: true,
      message: 'Wishlist cleared',
      data: []
    });
  } catch (error) {
    console.error('Error clearing wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Error clearing wishlist',
      error: error.message
    });
  }
});

module.exports = router;
