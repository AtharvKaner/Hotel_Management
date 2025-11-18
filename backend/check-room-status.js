const db = require('./config/database');

async function checkRoomStatuses() {
  try {
    console.log('Checking Room Statuses in Database...\n');
    
    // Get all rooms with their status
    const [rooms] = await db.query(`
      SELECT 
        r.Room_ID,
        r.Room_No,
        r.Type,
        r.Status,
        r.Price,
        h.Name as Hotel_Name
      FROM room r
      JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
      ORDER BY h.Hotel_ID, r.Room_No
      LIMIT 20
    `);
    
    console.log(`Total rooms checked: ${rooms.length}\n`);
    
    // Count by status
    const statusCount = {};
    rooms.forEach(room => {
      statusCount[room.Status] = (statusCount[room.Status] || 0) + 1;
    });
    
    console.log('Status Summary:');
    console.log('='.repeat(50));
    Object.entries(statusCount).forEach(([status, count]) => {
      console.log(`${status.padEnd(20)}: ${count} rooms`);
    });
    
    console.log('\n' + '='.repeat(70));
    console.log('Room Details:');
    console.log('='.repeat(70));
    rooms.forEach(room => {
      console.log(`Room ${room.Room_No.toString().padEnd(5)} | ${room.Type.padEnd(15)} | Status: ${room.Status.padEnd(15)} | ${room.Hotel_Name}`);
    });
    
    // Check if any rooms are Available
    const availableCount = rooms.filter(r => r.Status === 'Available').length;
    console.log('\n' + '='.repeat(70));
    if (availableCount === 0) {
      console.log('❌ NO AVAILABLE ROOMS FOUND!');
      console.log('\nPossible issues:');
      console.log('1. All rooms marked as "Booked" or other status');
      console.log('2. Status values might be different (check for typos)');
      console.log('3. Need to update room statuses to "Available"');
      console.log('\nTo fix, run in MySQL:');
      console.log('UPDATE room SET Status = "Available" WHERE Status != "Available";');
    } else {
      console.log(`✅ ${availableCount} rooms are Available`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkRoomStatuses();
