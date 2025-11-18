const http = require('http');

// Test booking creation
async function testBooking() {
  console.log('=== Testing Booking Creation ===\n');
  
  const bookingData = {
    roomId: 101,
    customerId: 11,
    checkIn: '2025-11-15',
    checkOut: '2025-11-17'
  };
  
  console.log('Booking Data:', JSON.stringify(bookingData, null, 2));
  
  const postData = JSON.stringify(bookingData);
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/bookings',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        console.log('\nResponse Status:', res.statusCode);
        console.log('\n=== Response Data ===');
        console.log(JSON.stringify(response, null, 2));
        
        if (response.success) {
          console.log('\n✅ Booking created successfully!');
          console.log(`Booking ID: ${response.data.bookingId}`);
        } else {
          console.log('\n❌ Booking failed');
          console.log('Error:', response.message);
        }
      } catch (err) {
        console.error('Error parsing response:', err.message);
        console.log('Raw data:', data);
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Error:', error.message);
    console.log('\nMake sure:');
    console.log('1. Backend server is running on port 5000');
    console.log('2. Database is connected');
    console.log('3. Room ID and Customer ID exist in database');
  });

  req.write(postData);
  req.end();
}

testBooking();
