const db = require('./config/database');

async function testQuery() {
  try {
    console.log('Testing direct database query...');
    
    const query = `SELECT h.Hotel_ID as hotel_id, h.Name as name, h.Location as location, 
                   h.Rating as rating, h.No_of_Rooms as total_rooms, h.Contact_Number as phone, 
                   h.Email as email, MIN(r.Price) as price_per_night 
                   FROM hotel h 
                   LEFT JOIN room r ON h.Hotel_ID = r.Hotel_ID 
                   WHERE 1=1 
                   GROUP BY h.Hotel_ID, h.Name, h.Location, h.Rating, h.No_of_Rooms, h.Contact_Number, h.Email 
                   ORDER BY h.Rating DESC`;
    
    const [hotels] = await db.query(query);
    console.log(`Found ${hotels.length} hotels`);
    console.log('First hotel:', hotels[0]);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

testQuery();
