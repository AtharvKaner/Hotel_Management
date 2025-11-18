const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/bookings/customer/11',
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log('Testing API: http://localhost:5000/api/bookings/customer/11\n');

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      console.log('=== API Response ===\n');
      console.log(`Success: ${response.success}`);
      console.log(`Count: ${response.count}`);
      
      if (response.data && response.data.length > 0) {
        console.log('\n=== First Booking Data ===');
        const booking = response.data[0];
        console.log(`Booking ID: ${booking.Booking_ID}`);
        console.log(`Hotel Name: ${booking.Hotel_Name || 'MISSING!'}`);
        console.log(`Hotel Location: ${booking.Hotel_Location || 'MISSING!'}`);
        console.log(`Room Number: ${booking.Room_No || 'MISSING!'}`);
        console.log(`Room Type: ${booking.Room_Type || 'MISSING!'}`);
        console.log(`Room Price: ₹${booking.Room_Price || 'MISSING!'}`);
        console.log(`Check-in: ${booking.Check_in}`);
        console.log(`Check-out: ${booking.Check_out}`);
        console.log(`Status: ${booking.Status}`);
        console.log(`Payment Amount: ${booking.Payment_Amount || 'Not paid'}`);
        console.log(`Payment Method: ${booking.Payment_Method || 'N/A'}`);
        
        console.log('\n=== Validation ===');
        console.log(`Hotel_Name field exists: ${booking.Hotel_Name ? '✅' : '❌'}`);
        console.log(`Room_Price field exists: ${booking.Room_Price ? '✅' : '❌'}`);
      }
    } catch (err) {
      console.error('Error parsing response:', err.message);
      console.log('Raw data:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('Error:', error.message);
});

req.end();
