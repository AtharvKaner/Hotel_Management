const http = require('http');

async function testAllHotels() {
  console.log('Testing Available Rooms for All Hotels...\n');
  
  // Test hotels 1-10
  for (let hotelId = 1; hotelId <= 10; hotelId++) {
    await new Promise((resolve) => {
      const options = {
        hostname: 'localhost',
        port: 5000,
        path: `/api/bookings/rooms/${hotelId}?checkIn=2025-11-20&checkOut=2025-11-22`,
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
            
            if (response.success) {
              console.log(`Hotel ${hotelId}: ${response.count} available rooms`);
              if (response.data.length > 0) {
                response.data.forEach(room => {
                  console.log(`  - Room ${room.Room_No} (${room.Type}) - ₹${room.Price} - ${room.Status}`);
                });
              }
            } else {
              console.log(`Hotel ${hotelId}: Error - ${response.message}`);
            }
            console.log('');
            resolve();
          } catch (error) {
            console.error(`Hotel ${hotelId}: Parse error`);
            resolve();
          }
        });
      });

      req.on('error', (error) => {
        console.error(`Hotel ${hotelId}: Connection error`);
        resolve();
      });

      req.end();
    });
    
    // Small delay between requests
    await new Promise(r => setTimeout(r, 100));
  }
  
  console.log('✅ Testing complete!');
}

testAllHotels();
