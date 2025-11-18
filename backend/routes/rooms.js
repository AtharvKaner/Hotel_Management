const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Update room status
router.put('/rooms/:roomId/status', async (req, res) => {
  try {
    const { roomId } = req.params;
    const { status } = req.body;
    
    // Validate status
    const validStatuses = ['Available', 'Booked', 'Maintenance'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }
    
    await db.query(
      'UPDATE room SET Status = ? WHERE Room_ID = ?',
      [status, roomId]
    );
    
    res.json({
      success: true,
      message: `Room ${roomId} status updated to ${status}`
    });
  } catch (error) {
    console.error('Error updating room status:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating room status',
      error: error.message
    });
  }
});

// Reset all rooms to Available
router.post('/rooms/reset-all', async (req, res) => {
  try {
    const [result] = await db.query(
      "UPDATE room SET Status = 'Available'"
    );
    
    res.json({
      success: true,
      message: `${result.affectedRows} rooms set to Available`,
      affectedRows: result.affectedRows
    });
  } catch (error) {
    console.error('Error resetting room statuses:', error);
    res.status(500).json({
      success: false,
      message: 'Error resetting room statuses',
      error: error.message
    });
  }
});

module.exports = router;
