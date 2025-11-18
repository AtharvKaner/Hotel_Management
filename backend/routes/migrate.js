const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Run database migrations
router.post('/migrate', async (req, res) => {
  try {
    const results = [];
    
    // Check if Password column exists
    const [columns] = await db.query(
      "SHOW COLUMNS FROM customer LIKE 'Password'"
    );
    
    if (columns.length === 0) {
      // Add Password column
      await db.query(
        'ALTER TABLE customer ADD COLUMN Password VARCHAR(255)'
      );
      results.push('✅ Password column added to Customer table');
      
      // Set default password for existing customers
      await db.query(
        "UPDATE customer SET Password = 'password123' WHERE Password IS NULL"
      );
      results.push('✅ Default password set for existing customers (password123)');
    } else {
      results.push('ℹ️ Password column already exists');
    }
    
    // Get updated schema
    const [updatedColumns] = await db.query('SHOW COLUMNS FROM customer');
    
    res.json({
      success: true,
      message: 'Migration completed',
      results,
      schema: updatedColumns.map(col => ({
        field: col.Field,
        type: col.Type,
        null: col.Null,
        key: col.Key
      }))
    });
  } catch (error) {
    console.error('Migration error:', error);
    res.status(500).json({
      success: false,
      message: 'Migration failed',
      error: error.message
    });
  }
});

module.exports = router;
