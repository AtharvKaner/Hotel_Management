const http = require('http');

// Test cancelling a booking
async function testCancelBooking() {
  console.log('=== Testing Booking Cancellation ===\n');
  
  const bookingId = 14; // Use an existing booking ID
  
  console.log(`Attempting to cancel booking ID: ${bookingId}\n`);
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: `/api/bookings/${bookingId}`,
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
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
        console.log('Response Status:', res.statusCode);
        console.log('\n=== Response Data ===');
        console.log(JSON.stringify(response, null, 2));
        
        if (response.success) {
          console.log('\n✅ Booking cancelled successfully!');
          console.log(`Room ID ${response.data.roomId} should now be Available`);
        } else {
          console.log('\n❌ Failed to cancel booking');
        }
      } catch (err) {
        console.error('Error parsing response:', err.message);
        console.log('Raw data:', data);
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Error:', error.message);
    console.log('\nMake sure the backend server is running on port 5000');
  });

  req.end();
}

testCancelBooking();
