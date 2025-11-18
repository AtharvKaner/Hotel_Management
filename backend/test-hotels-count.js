const http = require('http');

function testHotelsAPI() {
  console.log('Testing Hotels API...\n');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/hotels',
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
        
        console.log('✅ API Response received');
        console.log(`📊 Total hotels: ${response.data.length}`);
        console.log(`✨ Status: ${response.success ? 'Success' : 'Failed'}\n`);
        
        console.log('Hotel Details:');
        console.log('='.repeat(80));
        response.data.forEach((hotel, index) => {
          console.log(`${index + 1}. ${hotel.name} - ${hotel.location}`);
          console.log(`   Rating: ${hotel.rating}⭐ | Price: ₹${hotel.price_per_night}/night`);
          console.log(`   Rooms: ${hotel.no_of_rooms} | ID: ${hotel.id}`);
          console.log('-'.repeat(80));
        });
      } catch (error) {
        console.error('❌ Error parsing response:', error.message);
        console.error('Response data:', data);
        process.exit(1);
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Error testing API:');
    console.error('   No response from server. Is the server running?');
    console.error(`   Error: ${error.message}`);
    console.error('   Run: npm start');
    process.exit(1);
  });

  req.end();
}

testHotelsAPI();
