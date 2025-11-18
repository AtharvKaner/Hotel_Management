require('dotenv').config();
const db = require('./config/database');

async function checkTables() {
  try {
    console.log('Checking database structure...\n');
    
    // Check room table
    console.log('📋 ROOM TABLE STRUCTURE:');
    const [roomStructure] = await db.query('DESCRIBE room');
    console.table(roomStructure);
    
    console.log('\n📊 SAMPLE ROOMS:');
    const [rooms] = await db.query('SELECT * FROM room LIMIT 5');
    console.table(rooms);
    
    // Check booking table
    console.log('\n📋 BOOKING TABLE STRUCTURE:');
    const [bookingStructure] = await db.query('DESCRIBE booking');
    console.table(bookingStructure);
    
    console.log('\n📊 SAMPLE BOOKINGS:');
    const [bookings] = await db.query('SELECT * FROM booking LIMIT 5');
    console.table(bookings);
    
    // Check room types
    console.log('\n🏨 AVAILABLE ROOM TYPES:');
    const [types] = await db.query('SELECT DISTINCT Type, COUNT(*) as Total, SUM(CASE WHEN Status = "Available" THEN 1 ELSE 0 END) as Available FROM room GROUP BY Type');
    console.table(types);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkTables();
