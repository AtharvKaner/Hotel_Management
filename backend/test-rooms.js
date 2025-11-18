const http = require('http');

async function testRooms() {
  console.log('Testing Available Rooms Endpoint...\n');
  
  const hotelId = 1;
  const checkIn = '2025-11-20';
  const checkOut = '2025-11-22';
  
  const url = `/api/bookings/rooms/${hotelId}?checkIn=${checkIn}&checkOut=${checkOut}`;
  
  console.log(`Testing: GET http://localhost:5000${url}\n`);
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: url,
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        
        console.log('Status Code:', res.statusCode);
        console.log('Response:', JSON.stringify(response, null, 2));
        
        if (response.success) {
          console.log(`\n✅ Found ${response.count} available rooms`);
          if (response.data.length > 0) {
            console.log('\nRoom Details:');
            response.data.forEach((room, idx) => {
              console.log(`${idx + 1}. Room ${room.Room_No} - ${room.Type} - ₹${room.Price} - Status: ${room.Status}`);
            });
          } else {
            console.log('\n⚠️ No rooms available for selected dates');
          }
        } else {
          console.log('\n❌ Error:', response.message);
          if (response.error) {
            console.log('Details:', response.error);
          }
        }
      } catch (error) {
        console.error('❌ Error parsing response:', error.message);
        console.error('Raw response:', data);
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Request failed:', error.message);
    console.error('Make sure the server is running on port 5000');
  });

  req.end();
}

testRooms();
