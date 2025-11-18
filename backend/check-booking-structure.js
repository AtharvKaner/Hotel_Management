const db = require('./config/database');

async function checkBookingStructure() {
  try {
    console.log('=== Checking Booking and Related Tables ===\n');
    
    // Check booking table
    console.log('1. Booking Table Structure:');
    const [bookingCols] = await db.query('DESCRIBE booking');
    bookingCols.forEach(col => {
      console.log(`   ${col.Field} (${col.Type})`);
    });
    
    // Check if there are any triggers for booking cancellation
    console.log('\n2. Checking Triggers:');
    const [triggers] = await db.query("SHOW TRIGGERS WHERE `Table` = 'booking'");
    if (triggers.length > 0) {
      triggers.forEach(trigger => {
        console.log(`   ${trigger.Trigger} - ${trigger.Event} ${trigger.Timing}`);
      });
    } else {
      console.log('   No triggers found for booking table');
    }
    
    // Check room status values
    console.log('\n3. Sample Booking Data:');
    const [bookings] = await db.query('SELECT Booking_ID, Room_ID, Status, Check_in, Check_out FROM booking LIMIT 3');
    bookings.forEach(b => {
      console.log(`   Booking ${b.Booking_ID}: Room ${b.Room_ID}, Status: ${b.Status}`);
    });
    
    console.log('\n4. Sample Room Status:');
    const [rooms] = await db.query('SELECT Room_ID, Room_No, Status FROM room LIMIT 3');
    rooms.forEach(r => {
      console.log(`   Room ${r.Room_ID} (${r.Room_No}): ${r.Status}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkBookingStructure();
