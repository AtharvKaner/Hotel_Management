const mysql = require('mysql2/promise');

async function updateHotelImages() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'hotel_admin',
    password: 'hotel123',
    database: 'hotel_management_system'
  });

  try {
    console.log('Connected to database...');

    const hotels = [
      { name: 'The Taj Mahal Palace', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80' },
      { name: 'Trident Nariman Point', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80' },
      { name: 'ITC Grand Central', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80' },
      { name: 'The St. Regis Mumbai', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80' },
      { name: 'JW Marriott Juhu', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80' },
      { name: 'Sahara Star', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80' },
      { name: 'Four Seasons Hotel', image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80' },
      { name: 'The Oberoi', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80' },
      { name: 'Hotel Marine Plaza', image: 'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80' },
      { name: 'The Lalit Mumbai', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80' }
    ];

    for (const hotel of hotels) {
      const [result] = await connection.execute(
        'UPDATE hotel SET image_url = ? WHERE Name = ?',
        [hotel.image, hotel.name]
      );
      console.log(`✓ Updated ${hotel.name} - Rows affected: ${result.affectedRows}`);
    }

    // Verify all updates
    console.log('\n--- Verification ---');
    const [rows] = await connection.execute('SELECT Hotel_ID, Name, image_url FROM hotel ORDER BY Hotel_ID');
    rows.forEach(row => {
      console.log(`${row.Hotel_ID}. ${row.Name}: ${row.image_url ? '✓ Has image' : '✗ No image'}`);
    });

    console.log('\n✅ All hotel images updated successfully!');
  } catch (error) {
    console.error('Error updating hotel images:', error.message);
  } finally {
    await connection.end();
  }
}

updateHotelImages();
