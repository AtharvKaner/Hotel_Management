const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all hotels with filters
router.get('/', async (req, res) => {
  try {
    const { 
      location, 
      minPrice, 
      maxPrice, 
      minRating,
      amenities,
      sortBy 
    } = req.query;

    let query = 'SELECT h.Hotel_ID as hotel_id, h.Name as name, h.Location as location, h.Rating as rating, h.No_of_Rooms as total_rooms, h.Contact_Number as phone, h.Email as email, h.image_url, MIN(r.Price) as price_per_night FROM hotel h LEFT JOIN room r ON h.Hotel_ID = r.Hotel_ID WHERE 1=1';
    const params = [];

    // Filter by location
    if (location) {
      query += ' AND (h.Location LIKE ? OR h.Name LIKE ?)';
      params.push(`%${location}%`, `%${location}%`);
    }

    // Filter by rating
    if (minRating) {
      query += ' AND h.Rating >= ?';
      params.push(parseFloat(minRating));
    }

    // Group by hotel to get minimum price - must include all non-aggregated columns
    query += ' GROUP BY h.Hotel_ID, h.Name, h.Location, h.Rating, h.No_of_Rooms, h.Contact_Number, h.Email, h.image_url';

    // Filter by price range (after grouping)
    let havingClauses = [];
    if (minPrice) {
      havingClauses.push('MIN(r.Price) >= ?');
      params.push(parseFloat(minPrice));
    }
    if (maxPrice) {
      havingClauses.push('MIN(r.Price) <= ?');
      params.push(parseFloat(maxPrice));
    }
    if (havingClauses.length > 0) {
      query += ' HAVING ' + havingClauses.join(' AND ');
    }

    // Sort hotels
    if (sortBy) {
      switch (sortBy) {
        case 'price-low':
        case 'price_asc':
          query += ' ORDER BY MIN(r.price_per_night) ASC';
          break;
        case 'price-high':
        case 'price_desc':
          query += ' ORDER BY MIN(r.price_per_night) DESC';
          break;
        case 'rating':
        case 'rating_desc':
          query += ' ORDER BY h.rating DESC';
          break;
        case 'name':
        case 'name_asc':
          query += ' ORDER BY h.name ASC';
          break;
        case 'recommended':
        default:
          query += ' ORDER BY h.rating DESC';
      }
    } else {
      query += ' ORDER BY h.rating DESC';
    }

    const [hotels] = await db.query(query, params);

    // Add default values and format for frontend
    const hotelsWithDefaults = hotels.map(hotel => ({
      ...hotel,
      id: hotel.hotel_id,
      price: hotel.price_per_night || 0,
      reviews: 0, // Your DB doesn't have review count
      image_url: hotel.image_url || `https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800`, // Use DB image or default
      amenities: '[]', // Your DB doesn't have amenities field
      description: `Welcome to ${hotel.name} located in ${hotel.location}. Contact: ${hotel.phone}`,
      check_in_time: '3:00 PM',
      check_out_time: '11:00 AM'
    }));

    res.json({
      success: true,
      count: hotelsWithDefaults.length,
      data: hotelsWithDefaults
    });
  } catch (error) {
    console.error('Error fetching hotels:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotels',
      error: error.message
    });
  }
});

// 1️⃣ GET all hotels with their rooms (TASK 1: HOTEL PAGE)
router.get('/with-rooms', async (req, res) => {
  try {
    const { hotelId } = req.query;
    
    let query = `
      SELECT h.Hotel_ID, h.Name AS Hotel_Name, h.Location, h.Rating, 
             r.Room_ID, r.Room_No, r.Type, r.Price, r.Status
      FROM Room r 
      JOIN Hotel h ON r.Hotel_ID = h.Hotel_ID
    `;
    const params = [];

    if (hotelId) {
      query += ' WHERE h.Hotel_ID = ?';
      params.push(hotelId);
    }

    query += ' ORDER BY h.Hotel_ID, r.Type, r.Room_No';

    const [rows] = await db.query(query, params);

    // Group rooms by hotel
    const hotelsMap = {};
    rows.forEach(row => {
      if (!hotelsMap[row.Hotel_ID]) {
        hotelsMap[row.Hotel_ID] = {
          Hotel_ID: row.Hotel_ID,
          Hotel_Name: row.Hotel_Name,
          Location: row.Location,
          Rating: row.Rating,
          rooms: []
        };
      }
      
      if (row.Room_ID) {
        hotelsMap[row.Hotel_ID].rooms.push({
          Room_ID: row.Room_ID,
          Room_No: row.Room_No,
          Type: row.Type,
          Price: parseFloat(row.Price),
          Status: row.Status
        });
      }
    });

    const hotels = Object.values(hotelsMap);

    res.json({
      success: true,
      count: hotels.length,
      data: hotels
    });
  } catch (error) {
    console.error('Error fetching hotels with rooms:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotels with rooms',
      error: error.message
    });
  }
});

// GET single hotel by ID
router.get('/:id', async (req, res) => {
  try {
    const hotelId = parseInt(req.params.id);
    const [hotels] = await db.query(
      `SELECT h.Hotel_ID as hotel_id, h.Name as name, h.Location as location, 
       h.Rating as rating, h.No_of_Rooms as total_rooms, h.Contact_Number as phone, 
       h.Email as email, h.image_url, MIN(r.Price) as price_per_night 
       FROM hotel h 
       LEFT JOIN room r ON h.Hotel_ID = r.Hotel_ID 
       WHERE h.Hotel_ID = ? 
       GROUP BY h.Hotel_ID, h.image_url`, 
      [hotelId]
    );

    if (hotels.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    const hotel = {
      ...hotels[0],
      id: hotels[0].hotel_id,
      price: hotels[0].price_per_night || 0,
      reviews: 0,
      image_url: hotels[0].image_url || `https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800`,
      amenities: '[]',
      description: `Welcome to ${hotels[0].name} located in ${hotels[0].location}. Contact: ${hotels[0].phone}`,
      check_in_time: '3:00 PM',
      check_out_time: '11:00 AM'
    };

    res.json({
      success: true,
      data: hotel
    });
  } catch (error) {
    console.error('Error fetching hotel:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotel',
      error: error.message
    });
  }
});

// CREATE new hotel
router.post('/', async (req, res) => {
  try {
    const {
      name,
      location,
      description,
      rating,
      reviews,
      price_per_night,
      image_url,
      amenities,
      total_rooms
    } = req.body;

    if (!name || !location || !price_per_night) {
      return res.status(400).json({
        success: false,
        message: 'Name, location, and price are required'
      });
    }

    const amenitiesJson = JSON.stringify(amenities || []);

    const [result] = await db.query(
      'INSERT INTO Hotel (name, location, description, rating, reviews, price_per_night, image_url, amenities, total_rooms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, location, description, rating || 0, reviews || 0, price_per_night, image_url, amenitiesJson, total_rooms || 0]
    );

    res.status(201).json({
      success: true,
      message: 'Hotel created successfully',
      data: {
        hotel_id: result.insertId,
        name,
        location,
        price_per_night
      }
    });
  } catch (error) {
    console.error('Error creating hotel:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating hotel',
      error: error.message
    });
  }
});

// UPDATE hotel
router.put('/:id', async (req, res) => {
  try {
    const hotelId = parseInt(req.params.id);
    const updates = req.body;

    if (updates.amenities) {
      updates.amenities = JSON.stringify(updates.amenities);
    }

    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(updates), hotelId];

    await db.query(`UPDATE Hotel SET ${fields} WHERE hotel_id = ?`, values);

    res.json({
      success: true,
      message: 'Hotel updated successfully'
    });
  } catch (error) {
    console.error('Error updating hotel:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating hotel',
      error: error.message
    });
  }
});

// DELETE hotel
router.delete('/:id', async (req, res) => {
  try {
    const hotelId = parseInt(req.params.id);
    await db.query('DELETE FROM Hotel WHERE hotel_id = ?', [hotelId]);

    res.json({
      success: true,
      message: 'Hotel deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting hotel:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting hotel',
      error: error.message
    });
  }
});

// GET hotel rooms
router.get('/:id/rooms', async (req, res) => {
  try {
    const hotelId = parseInt(req.params.id);
    const [rooms] = await db.query('SELECT * FROM room WHERE Hotel_ID = ? AND Status = "available"', [hotelId]);

    res.json({
      success: true,
      count: rooms.length,
      data: rooms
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

// GET hotel availability
router.get('/:id/availability', async (req, res) => {
  try {
    const hotelId = parseInt(req.params.id);
    const { check_in, check_out } = req.query;

    // Get total rooms
    const [hotel] = await db.query('SELECT No_of_Rooms as total_rooms FROM hotel WHERE Hotel_ID = ?', [hotelId]);
    
    if (hotel.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    // Get available rooms
    const [availableRooms] = await db.query(
      'SELECT COUNT(*) as count FROM room WHERE Hotel_ID = ? AND Status = "available"',
      [hotelId]
    );

    const availability = {
      hotelId,
      availableRooms: availableRooms[0].count,
      totalRooms: hotel[0].total_rooms
    };

    res.json({
      success: true,
      data: availability
    });
  } catch (error) {
    console.error('Error fetching availability:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching availability',
      error: error.message
    });
  }
});

module.exports = router;
