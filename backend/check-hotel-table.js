const db = require('./config/database');

async function checkHotelTable() {
  try {
    console.log('=== Checking Hotel Table Structure ===\n');
    
    // Describe hotel table
    const [columns] = await db.query('DESCRIBE hotel');
    
    console.log('Hotel table columns:');
    columns.forEach(col => {
      console.log(`  - ${col.Field} (${col.Type})`);
    });
    
    console.log('\n=== Checking Taj Mahal Palace Hotel ===\n');
    const [hotels] = await db.query("SELECT * FROM hotel WHERE Name LIKE '%Taj Mahal%'");
    
    if (hotels.length > 0) {
      console.log('Found Taj Mahal Palace:');
      const hotel = hotels[0];
      Object.keys(hotel).forEach(key => {
        console.log(`  ${key}: ${hotel[key]}`);
      });
    } else {
      console.log('Taj Mahal Palace not found in database');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkHotelTable();
