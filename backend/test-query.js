const mysql = require('mysql2/promise');

async function testQuery() {
  try {
    const conn = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'SQLdbms@1',
      database: 'hotel_management_system'
    });

    console.log('✅ Connected to database');

    // Test the exact query from hotels route
    const query = `SELECT h.Hotel_ID as hotel_id, h.Name as name, h.Location as location, 
                   h.Rating as rating, h.No_of_Rooms as total_rooms, h.Contact_Number as phone, 
                   h.Email as email, MIN(r.Price) as price_per_night 
                   FROM hotel h 
                   LEFT JOIN room r ON h.Hotel_ID = r.Hotel_ID 
                   WHERE 1=1 
                   GROUP BY h.Hotel_ID 
                   ORDER BY h.Rating DESC`;

    console.log('Running query...');
    const [hotels] = await conn.query(query);
    console.log(`✅ Found ${hotels.length} hotels`);
    console.log('First hotel:', hotels[0]);

    await conn.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
}

testQuery();
